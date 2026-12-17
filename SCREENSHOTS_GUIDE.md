# 實機截圖替換與上架檢核指南

本網站的 `<PhoneFrame />` 與單機主題切換元件會在建置（或開發伺服器）時**自動偵測** `public/screenshots/` 內的圖片：

- **目前狀態**：已全數補齊全站 **11 個截圖插槽**（包含直接從輕鬆記帳 v2.1.9.6 實際擷取的 10 張實機畫面與 6 大主題切換，以及依 Android XML／Java 原生規格還原的 `android-widgets.png` 桌面小工具圖）；日後仍可隨時以同名檔案覆蓋替換。
- **自動掃描機制**：尚未放入或新增的自訂檔名只要放入對應位置並重新整理或執行 `npm run build` 即自動換上（無須改程式碼）。
- **支援格式**：`.png`、`.webp`、`.jpg`（建議優先使用 `.png` 或 `.webp`）。
- **雙語截圖支援（選用）**：若英文版想放英文介面截圖，可命名為 `<檔名>.en.png`，未提供時中英文版自動共用 `<檔名>.png`。

---

## 1. 主功能截圖清單（5 張）

| 區塊位置 | 檔名（放進 `public/screenshots/`） | 目前狀態與內容 |
| :--- | :--- | :--- |
| Hero 畫面 01（首頁水位） | `hero-home.png` | **已載入**（v2.1.9.6 實機首頁結餘、預算水位與最近紀錄） |
| Hero 畫面 02 & Android Widget 區 | `android-widgets.png` | **已載入**（依原生 XML/Java 規格還原 4 款 Android 桌面小工具與 Code 39 載具條碼） |
| Hero 畫面 03 & Bento 01 主卡 | `feature-add-keypad.png` | **已載入**（v2.1.9.6 實機計算機小鍵盤與快速記帳畫面） |
| Bento 03 收支分析與退休模擬 | `feature-analytics.png` | **已載入**（v2.1.9.6 實機收支分析圓餅圖統計） |
| Bento 04 信用卡與真實分期卡 | `feature-credit-card.png` | **已載入**（v2.1.9.6 實機帳戶頁雙卡「準備繳納／即時未出帳」雙欄視圖） |

---

## 2. 六大官方主題截圖清單（6 張）

| 主題名稱 | 檔名（放進 `public/screenshots/`） | 目前狀態 |
| :--- | :--- | :--- |
| 侘寂經典（預設淺色） | `theme-light.png` | **已載入**（預設淺色主題實機截圖） |
| 深色模式 | `theme-dark.png` | **已載入**（`themes/dark.json` 實機套用截圖） |
| 櫻花粉 | `theme-sakura.png` | **已載入**（`themes/sakura.json` + 五瓣櫻花 SVG 實機截圖） |
| 深海湛藍 | `theme-ocean.png` | **已載入**（`themes/blue.json` 實機套用截圖） |
| 賽博龐克 | `theme-cyberpunk.png` | **已載入**（`themes/cyberpunk.json` 實機套用截圖） |
| 暮紫薄紅 | `theme-twilight.png` | **已載入**（`themes/twilight.json` 實機套用截圖） |

---

## 3. Google Play 上線前檢核表

只需編輯單一設定檔 **`src/config/site.ts`**（並同步更新 `public/robots.txt` 的 Sitemap 網址）：

1. **`siteUrl`**：改成最終部署的正式自訂網域。
2. **`contactEmail`**：填入你的 Google Play Console 開發者聯絡信箱，儲存後會自動顯示在 `/privacy/`、`/en/privacy/` 與頁尾。
3. **`playStore.status` 與 `playStore.url`**：送審前維持 `'coming_soon'`，封測或過審後改成 `'beta'` 或 `'live'` 即可啟用正式下載按鈕。
4. **Google Play Console 網址填寫參考**：
   - 官方網站：`https://<你的網域>/`
   - 隱私權政策：`https://<你的網域>/privacy/`（英文版：`https://<你的網域>/en/privacy/`）
   - 產品路線圖：`https://<你的網域>/roadmap/`（英文版：`https://<你的網域>/en/roadmap/`）
