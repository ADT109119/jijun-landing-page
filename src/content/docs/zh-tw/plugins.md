---
title: 擴充外掛開發指南
description: 學習輕鬆記帳沙箱外掛架構、最小權限聲明、完整 Context API、資料事件攔截 Hook 與完整實戰範例。
locale: zh-TW
docSlug: plugins
category: developers
order: 6
badge: PLUGIN_DEV_GUIDE.md
sourceFile: PLUGIN_DEV_GUIDE.md
keywords: [外掛, Plugin, 沙箱, Sandbox, Permissions, Context API, Hook, IndexedDB, Chart.js, QR Code]
---

## 1. 外掛模組結構

每個擴充外掛皆為單一 ES Module `.js` 檔案，透過 `export default` 匯出 `meta`、`init(context)` 與選填的 `destroy()` 生命週期函式：

```javascript
export default {
  meta: {
    id: 'com.yourname.pluginname',
    name: '插件名稱',
    version: '1.0',
    description: '簡短說明此插件的功能',
    author: '作者名稱',
    permissions: ['ui', 'storage', 'data:read'],
  },
  init(context) {
    context.ui.showToast('插件已初始化', 'success');
  },
  destroy() {
    // 插件卸載時釋放自訂 DOM、計時器或監聽器
  },
};
```

---

## 2. 沙箱安全模型與權限聲明

所有外掛皆在受控沙箱內運作。**安裝授權前僅靜態解析 `meta`**，並阻擋直接存取全域 `window.localStorage`、`indexedDB`、`window.app` 與 `importScripts()`（嘗試存取將拋出 `Access Denied`）。

您必須在 `meta.permissions` 中明確聲明所需權限，未聲明的 API 呼叫將拋出 `Permission Denied`：

| 權限鍵名 | 授權範圍 |
| -------- | -------- |
| `storage` | 存取 `context.storage.*`（外掛專屬隔離儲存空間，底層為非同步 IndexedDB + 同步記憶體快取相容層） |
| `data:read` | 讀取交易紀錄、帳戶、分類、債務與聯絡人（`getRecords`, `getAccounts`, `getDebts` 等） |
| `data:write` | 新增或修改交易紀錄、債務與聯絡人（`addRecord`, `updateRecord`, `addDebt` 等） |
| `ui` | 註冊自訂頁面（`registerPage`）、首頁小工具（`registerHomeWidget`）、對話框與 Toast 提示 |
| `network` | 允許呼叫外部網路請求（`fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`；未聲明時將於沙箱攔截） |

---

## 3. Context API 完整參考

### `context.ui`（需 `ui` 權限）
- `showToast(msg, type)`：顯示提示訊息（`'success' | 'error' | 'info'`）。
- `registerPage(routeId, title, renderFn)`：註冊自訂路由（透過 `#routeId` 存取），`renderFn(container)` 接收掛載容器。
- `registerHomeWidget(id, renderFn)`：於 App 首頁插入自訂資訊卡片小工具。
- `navigateTo(hash)`：切換頁面（如 `'#home'`）。
- `showConfirm(title, message)` / `showAlert(title, message)`：回傳 `Promise<boolean>`。

### `context.data`（需 `data:read` / `data:write`）
- 讀取：`getRecords()`、`getAccounts()`、`getDebts()`、`getContacts()`、`getCategories(type)`、`getCategory(type, id)`。
- 寫入：`addRecord(record)`、`updateRecord(id, updates)`、`addDebt(debt)`、`updateDebt(id, updates)`、`addContact(contact)`。

### `context.storage`（需 `storage` 權限）
- `setItem(key, value)` / `getItem(key)` / `removeItem(key)` / `clear()`
- `setJSON(key, object)` / `getJSON(key)`
- **完全同步呼叫體驗**：底層採用非同步 IndexedDB 並以無原型鏈記憶體快取（`Object.create(null)`）同步代理，開發者無須加上 `await`。

### `context.utils` 與 `context.lib`（v2.1.9.4+）
- `context.utils.escapeHTML(str)`：HTML 實體安全轉義，組裝自訂介面時防止 XSS。
- `context.lib.Chart`：直接取用內建 `Chart.js` 建構子繪製自訂圖表。
- `context.lib.decodeQrCanvas(canvas)`：非同步離線 QR Code 解碼器（回傳字串或 `null`）。

### `context.events`
- `on(hookName, callback)` / `off(hookName, callback)`

---

## 4. 事件生命週期 Hook 列表

| 類別 | Hook 名稱 | Payload 與攔截能力 |
| ---- | --------- | ------------------ |
| UI | `onPageRenderBefore` / `onPageRenderAfter` | `pageName`（例如 `'home'`, `'records'`, `'my-page'`） |
| UI | `onPageClick` | 全站 `MouseEvent` |
| 資料 | `onRecordSaveBefore` | `record`；支援 `async/await`，回傳 `null` 可**取消儲存**，回傳新物件可**修改寫入內容** |
| 資料 | `onRecordSaveAfter` | 已寫入且含 `id` 的 `record` |
| 資料 | `onRecordUpdateBefore` / `After` | `{ old, updates }`；回傳 `{ updates }` 可修改更新內容 |
| 資料 | `onRecordDeleteBefore` / `After` | `{ id }`；回傳 `false` 可**取消刪除** |

---

## 5. 實戰範例

### 範例一：大額消費防呆守衛（攔截器）

```javascript
export default {
  meta: {
    id: 'com.example.budgetguard',
    name: '預算守衛',
    version: '1.0',
    description: '單筆支出超過 10,000 元時跳出二次確認',
    author: 'Easy Accounting Community',
    permissions: ['ui'],
  },
  init(context) {
    context.events.on('onRecordSaveBefore', async (record) => {
      if (record.type === 'expense' && record.amount > 10000) {
        const confirmed = await context.ui.showConfirm(
          '高額消費確認',
          `這筆支出金額為 $${record.amount}，確定要記錄嗎？`
        );
        if (!confirmed) return null; // 攔截儲存
      }
      return record;
    });
  },
};
```

### 範例二：註冊自訂儀表板頁面

```javascript
export default {
  meta: {
    id: 'com.example.dashboard',
    name: '自訂儀表板',
    version: '1.0',
    description: '示範註冊獨立頁面並使用 escapeHTML 安全輸出',
    author: 'Easy Accounting Community',
    permissions: ['ui', 'data:read'],
  },
  init(context) {
    context.ui.registerPage('dashboard', '我的儀表板', (container) => {
      const records = context.data.getRecords();
      const countText = context.utils.escapeHTML(String(records.length));

      container.innerHTML = `
        <div class="p-4 space-y-3">
          <h1 class="text-2xl font-bold">帳務概覽</h1>
          <p>目前共有 ${countText} 筆記帳紀錄。</p>
          <button id="go-home" class="px-4 py-2 rounded-lg bg-wabi-primary text-white">返回首頁</button>
        </div>
      `;

      container.querySelector('#go-home')?.addEventListener('click', () => {
        context.ui.navigateTo('#home');
      });
    });
  },
};
```
