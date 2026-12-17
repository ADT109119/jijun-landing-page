# 輕鬆記帳（Easy Accounting）官方雙語 Landing Page

本專案為 [輕鬆記帳 (jijun)](https://github.com/ADT109119/jijun) 打造的雙語靜態官方網站與 Google Play 上架合規站點，採用 **Astro + Tailwind CSS (SSG)** 建置，延續原 App 清新日系侘寂（Wabi-sabi）純亮色風格。

## 頁面路由

- `/` — 繁體中文首頁（初次造訪會自動偵測非中文瀏覽器並導向 `/en/`，排除搜尋引擎爬蟲並記憶手動切換偏好）
- `/en/` — English Landing Page
- `/roadmap/`、`/en/roadmap/` — 雙語產品路線圖與版本演進頁
- `/docs/`、`/en/docs/` — 內建雙語文件中心與 7 篇使用／自架／開發者手冊（由 `src/content/docs/` Markdown 產生，含即時搜尋、目錄與程式碼複製）
- `/privacy/`、`/en/privacy/` — Google Play 送審與 Data Safety 專用靜態隱私權政策頁
- `/license/`、`/en/license/` — MIT 原始碼授權、視覺資產版權聲明與第三方開源函式庫清單
- `/sitemap-index.xml` — 建置時自動生成雙語 `hreflang` Sitemap

## 常用指令

```bash
# 安裝依賴
npm install

# 啟動本地開發伺服器
npm run dev

# 型別與語法檢查
npm run check

# 建置純靜態網站（產出至 dist/）
npm run build

# 本地預覽建置結果
npm run preview
```

## 快速自訂與實機截圖替換

- **網站網址、Play 商店上架狀態、開發者信箱**：全部集中於 `src/config/site.ts`（並同步確認 `public/robots.txt` 的 Sitemap URL）。
- **實機截圖替換**：將截圖放進 `public/screenshots/` 即可自動生效，完整檔名與拍攝說明請參閱 [SCREENSHOTS_GUIDE.md](./SCREENSHOTS_GUIDE.md)。

## 部署建議

本專案輸出 100% 純靜態檔案至 `dist/`，可直接部署至：

- **Cloudflare Pages**：Build command `npm run build`，Build output directory `dist`
- **GitHub Pages**：透過官方 `withastro/action` 或上傳 `dist/` 目錄即可部署至自訂網域根路徑 `/`
