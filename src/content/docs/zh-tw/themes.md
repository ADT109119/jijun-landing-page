---
title: 外觀主題開發指南
description: 透過單一 JSON 檔案覆寫全站 10 組 wabi-* 色彩變數與 CSS Selector 圖示替換，打造屬於自己的輕鬆記帳視覺風格。
locale: zh-TW
docSlug: themes
category: developers
order: 5
badge: THEME_DEV_GUIDE.md
sourceFile: THEME_DEV_GUIDE.md
keywords: [主題, Theme, JSON, CSS變數, wabi-bg, SVG, 消毒, 白名單, Sakura, 主題商店]
---

## 1. 主題檔案結構

輕鬆記帳的主題系統以純宣告式 `.json` 檔案構成，分為三個核心區段：基本資訊（metadata）、色彩覆寫（`colors`）與圖示替換（`icons`）。

```json
{
  "id": "com.yourname.themename",
  "name": "我的自訂主題",
  "description": "這是一個展示用的自訂外觀主題",
  "version": "1.0",
  "author": "作者名稱",
  "colors": {
    "wabi-bg": "#121212",
    "wabi-primary": "#BB86FC",
    "wabi-expense": "#CF6679",
    "wabi-income": "#03DAC6",
    "wabi-accent": "#03DAC6",
    "wabi-text-primary": "#E1E1E1",
    "wabi-text-secondary": "#A0A0A0",
    "wabi-surface": "#1E1E1E",
    "wabi-border": "#2C2C2C",
    "wabi-keypad": "#334155"
  },
  "icons": {
    "nav#bottom-nav a[data-page='home'] i.fa-house": {
      "type": "fontawesome",
      "className": "fa-solid fa-moon"
    }
  }
}
```

---

## 2. 10 組系統色彩變數對照表

在 `colors` 物件中覆寫以下 CSS 變數，即可即時變更整個應用程式的 TailwindCSS 視覺配色：

| 變數鍵名 | 預設色值 | 作用範圍 |
| -------- | -------- | -------- |
| `wabi-bg` | `#F5F5F3` | 最底層頁面背景色 |
| `wabi-primary` | `#334A52` | 主色調（頂部導覽、主要按鈕、標題字） |
| `wabi-expense` | `#B95A5A` | 支出金額與支出按鈕色彩 |
| `wabi-income` | `#6A9C89` | 收入金額與收入按鈕色彩 |
| `wabi-accent` | `#E2B67A` | 強調色（主要用於新增紀錄 `+` 浮動按鈕） |
| `wabi-text-primary` | `#2D3748` | 主要標題與一般內文 |
| `wabi-text-secondary` | `#718096` | 次要說明文字與未選取標籤 |
| `wabi-surface` | `#FFFFFF` | 卡片與明細列表表面背景 |
| `wabi-border` | `#E2E8F0` | 邊框與分隔線色彩 |
| `wabi-keypad` | `#E5E7EB` | 記帳計算機小鍵盤底色 |

> **安全過濾規則（v2.1.6.4+）**：`colors` 鍵名僅允許英數字、連字號與底線；色值中的 `;`、`}`、`@`、`<`、`>` 字元將自動移除以防範 CSS 注入。建議一律採用標準十六進位色碼（HEX）。

---

## 3. 圖示替換模式（Icons）

`icons` 的鍵名是一段 **CSS Selector**。主題系統會搭配 `MutationObserver` 持續監聽動態頁面切換，自動將符合選擇器的原生圖示隱藏並替換為以下三種模式之一：

### 模式 A：FontAwesome 圖示

```json
"nav#bottom-nav a[data-page='home'] i.fa-house": {
  "type": "fontawesome",
  "className": "fa-solid fa-star"
}
```

### 模式 B：內嵌靜態 SVG 字串

```json
".add-btn-icon": {
  "type": "svg",
  "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M12 2L2 22h20L12 2z\"/></svg>",
  "className": "text-wabi-primary w-6 h-6"
}
```

> **嚴格 SVG 白名單消毒（v2.1.9.4+）**：所有 `svg` 與 `svgPreview` 字串皆會透過 HTML5 `DOMParser` 進行嚴格白名單消毒：
> - 僅保留靜態幾何與漸層標籤（`svg`, `path`, `circle`, `ellipse`, `rect`, `line`, `polyline`, `polygon`, `g`, `defs`, `linearGradient`, `radialGradient`, `stop`, `title`, `clipPath`, `mask`, `a`）。
> - 自動剔除 `<script>`, `<foreignObject>`, `<iframe>`, `<style>`, `<use>`、SMIL 動畫、所有 `on*` 事件屬性及 `javascript:` / `data:` 危險 URI，以徹底防範 XSS。

### 模式 C：圖片／Base64

```json
"#sidebar-ledger-icon i": {
  "type": "image",
  "src": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "className": "rounded-full shadow-sm",
  "width": "24px",
  "height": "24px"
}
```

建議直接內嵌 **Base64 Data URL**，確保使用者在完全離線環境下也能完整顯示圖示。

---

## 4. 商店清單註冊（`public/themes/index.json`）

若希望提交主題至官方內建主題商店，請於 `public/themes/index.json` 新增對應條目：

```json
{
  "id": "com.yourname.themename",
  "name": "主題顯示名稱",
  "description": "簡短描述主題風格",
  "version": "1.0",
  "author": "作者名稱",
  "file": "themes/yourtheme.json",
  "svgPreview": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\">...</svg>",
  "iconPreview": "fa-solid fa-moon",
  "colorsPreview": {
    "bg": "#FFF0F5",
    "primary": "#D53F8C",
    "surface": "#FFFFFF",
    "accent": "#FFB6C1"
  }
}
```

### 縮圖優先順序
1. **`svgPreview`（最優先）**：使用 `viewBox` 與 `fill="currentColor"`，商店卡片會以 `primary` 色為底呈現白色向量縮圖（如櫻花粉的五瓣花）。
2. **`iconPreview`**：以 `bg` 色為底、`primary` 色顯示 FontAwesome 圖示。
3. **自動回退**：兩者皆未提供時以 `bg` 底色搭配 `primary` 圓點。

---

## 5. 測試與發布流程

1. 建立 `public/themes/yourtheme.json`，或在 App 的「設定 → 外觀主題」直接匯入本機 JSON 檔案測試。
2. 確認亮暗對比度、鍵盤輸入與各頁簽顯示正常。
3. 若為專案貢獻：更新 `public/themes/index.json`，執行 `npm run build && npx cap sync android` 驗證商店縮圖與版本更新機制無誤後提交 Pull Request。
