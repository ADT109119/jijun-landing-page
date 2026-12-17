---
title: Plugin Development Guide
description: Build sandboxed JavaScript plugins with explicit permission declarations, the full Context API, DataService lifecycle hooks, and real working examples.
locale: en
docSlug: plugins
category: developers
order: 6
badge: PLUGIN_DEV_GUIDE.md
sourceFile: PLUGIN_DEV_GUIDE.md
keywords: [plugin, extension, sandbox, permissions, Context API, hooks, IndexedDB, Chart.js, QR Code]
---

## 1. Plugin Module Structure

Every plugin is a single ES Module `.js` file with a `default` export containing `meta`, `init(context)`, and an optional `destroy()` cleanup method:

```javascript
export default {
  meta: {
    id: 'com.yourname.pluginname',
    name: 'My Plugin',
    version: '1.0',
    description: 'Short description of what this plugin does',
    author: 'Your Name',
    permissions: ['ui', 'storage', 'data:read'],
  },
  init(context) {
    context.ui.showToast('Plugin initialized', 'success');
  },
  destroy() {
    // Optional: clean up DOM nodes, timers, or event listeners on unload
  },
};
```

---

## 2. Sandbox Security & Permission Declarations

Plugins run inside a controlled sandbox. **Before user authorization, only `meta` is statically parsed**, and direct access to global `window.localStorage`, `indexedDB`, `window.app`, or `importScripts()` throws `Access Denied`.

Declare every required capability inside `meta.permissions`; undeclared API calls throw `Permission Denied`:

| Permission | Scope Granted |
| ---------- | ------------- |
| `storage` | Access isolated `context.storage.*` (backed by async IndexedDB with a synchronous in-memory cache layer) |
| `data:read` | Read records, accounts, categories, debts, and contacts (`getRecords`, `getAccounts`, `getDebts`, etc.) |
| `data:write` | Create or modify records, debts, and contacts (`addRecord`, `updateRecord`, `addDebt`, etc.) |
| `ui` | Register custom pages (`registerPage`), home widgets (`registerHomeWidget`), dialogs, and toasts |
| `network` | Allow external network APIs (`fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`); blocked by default without this flag |

---

## 3. Context API Reference

### `context.ui` (requires `ui`)
- `showToast(msg, type)`: Show a toast notification (`'success' | 'error' | 'info'`).
- `registerPage(routeId, title, renderFn)`: Register a custom route accessible at `#routeId`; `renderFn(container)` receives the DOM mount node.
- `registerHomeWidget(id, renderFn)`: Mount a custom widget card on the home screen.
- `navigateTo(hash)`: Navigate to an app route (e.g. `'#home'`).
- `showConfirm(title, message)` / `showAlert(title, message)`: Returns `Promise<boolean>`.

### `context.data` (requires `data:read` / `data:write`)
- Read: `getRecords()`, `getAccounts()`, `getDebts()`, `getContacts()`, `getCategories(type)`, `getCategory(type, id)`.
- Write: `addRecord(record)`, `updateRecord(id, updates)`, `addDebt(debt)`, `updateDebt(id, updates)`, `addContact(contact)`.

### `context.storage` (requires `storage`)
- `setItem(key, value)` / `getItem(key)` / `removeItem(key)` / `clear()`
- `setJSON(key, object)` / `getJSON(key)`
- **Synchronous ergonomics**: Backed by asynchronous IndexedDB with a null-prototype (`Object.create(null)`) in-memory cache, so plugins can call storage methods synchronously without `await`.

### `context.utils` & `context.lib` (v2.1.9.4+)
- `context.utils.escapeHTML(str)`: Escape untrusted strings into safe HTML entities to prevent XSS.
- `context.lib.Chart`: Built-in `Chart.js` constructor for rendering custom charts.
- `context.lib.decodeQrCanvas(canvas)`: Async offline QR Code decoder returning a string or `null`.

### `context.events`
- `on(hookName, callback)` / `off(hookName, callback)`

---

## 4. Event Lifecycle Hooks

| Category | Hook Name | Payload & Interception Behavior |
| -------- | --------- | ------------------------------- |
| UI | `onPageRenderBefore` / `onPageRenderAfter` | `pageName` (e.g. `'home'`, `'records'`, `'my-page'`) |
| UI | `onPageClick` | Global `MouseEvent` |
| Data | `onRecordSaveBefore` | `record`; supports `async/await`. Return `null` to **cancel save**, or return a modified object to **transform data** |
| Data | `onRecordSaveAfter` | Saved `record` including generated `id` |
| Data | `onRecordUpdateBefore` / `After` | `{ old, updates }`; return `{ updates }` to alter updates |
| Data | `onRecordDeleteBefore` / `After` | `{ id }`; return `false` to **cancel deletion** |

---

## 5. Working Examples

### Example 1: High-Spend Budget Guard Interceptor

```javascript
export default {
  meta: {
    id: 'com.example.budgetguard',
    name: 'Budget Guard',
    version: '1.0',
    description: 'Prompts for confirmation on single expenses over $10,000',
    author: 'Easy Accounting Community',
    permissions: ['ui'],
  },
  init(context) {
    context.events.on('onRecordSaveBefore', async (record) => {
      if (record.type === 'expense' && record.amount > 10000) {
        const confirmed = await context.ui.showConfirm(
          'High-Value Expense Check',
          `This expense is $${record.amount}. Are you sure you want to save it?`
        );
        if (!confirmed) return null; // Cancel save
      }
      return record;
    });
  },
};
```

### Example 2: Custom Dashboard Page

```javascript
export default {
  meta: {
    id: 'com.example.dashboard',
    name: 'Custom Dashboard',
    version: '1.0',
    description: 'Registers a custom page using safe escapeHTML rendering',
    author: 'Easy Accounting Community',
    permissions: ['ui', 'data:read'],
  },
  init(context) {
    context.ui.registerPage('dashboard', 'My Dashboard', (container) => {
      const records = context.data.getRecords();
      const count = context.utils.escapeHTML(String(records.length));

      container.innerHTML = `
        <div class="p-4 space-y-3">
          <h1 class="text-2xl font-bold">Ledger Overview</h1>
          <p>Total tracked transactions: ${count}</p>
          <button id="go-home" class="px-4 py-2 rounded-lg bg-wabi-primary text-white">Back to Home</button>
        </div>
      `;

      container.querySelector('#go-home')?.addEventListener('click', () => {
        context.ui.navigateTo('#home');
      });
    });
  },
};
```
