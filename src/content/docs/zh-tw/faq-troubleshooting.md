---
title: 常見問題與故障排除
description: 整理網頁版與 Android 資料轉移、端側 AI 離線快取、Google Drive 與 Docker 自架同步常見錯誤的快速排除方法。
locale: zh-TW
docSlug: faq-troubleshooting
category: support
order: 7
keywords: [FAQ, 故障排除, Troubleshooting, 資料不見, 資料遺失, IndexedDB, 空間不足, 持久化, persist, SQLite, CORS, Mixed Content, "403", "401", AI模型, OPFS, 遷移]
---

## 一般使用與資料遷移

### 我現在先用網頁版（PWA），之後 Google Play 上架可以無痛搬過去嗎？
**可以，100% 無縫銜接。** 網頁版與 Android 原生版使用完全相同的資料結構，您有兩種方式搬移：
1. **雲端同步搬移**：在網頁版登入 Google Drive 或自架同步並執行同步，安裝 Android 版後登入同一帳號即可自動拉回所有帳本。
2. **離線 JSON 匯出匯入**：在網頁版「設定 → 資料管理」匯出 JSON 備份檔，傳至 Android 手機並在 App 內匯入即可。

### 為什麼換了瀏覽器或無痕模式後，帳本變成空的？
因為輕鬆記帳網頁版採本機優先架構，資料直接存在當前瀏覽器的 `IndexedDB`。無痕視窗關閉即清空本機資料，不同瀏覽器之間的儲存空間也不互通。建議**不要在無痕模式下日常記帳**，並定期匯出 JSON 或開啟雲端同步。

### 手機空間接近全滿時，網頁版（IndexedDB）的資料會被自動刪除嗎？怎麼預防？
**有機率發生，但可以透過以下做法大幅降低甚至避免資料遺失風險。**

網頁版（PWA）預設使用瀏覽器的 `IndexedDB` 儲存帳本。當手機或電腦的**儲存空間接近全滿**（Storage Pressure）時，多數瀏覽器（Chrome、Edge、Brave、Safari 等）會啟動自動清理機制（Storage Eviction），刪除未被標記為「持久化」的網站資料，其中就包含 `IndexedDB`。此外，iOS Safari 對「**未加入主畫面且超過 7 天未開啟**」的網站，也有可能清理本機儲存資料。

**輕鬆記帳已內建的防護：**
- **自動申請持久化儲存**：網頁版每次啟動時都會主動呼叫瀏覽器的 `navigator.storage.persist()`，降低在空間吃緊時被自動清除的機率（部分瀏覽器會依網站互動度或是否已安裝 PWA 決定是否核准）。
- **Android 原生版改用 SQLite（v2.1.9.7 起）**：原生 App 已從 WebView `IndexedDB` 遷移至原生 SQLite（WAL）資料庫，不受瀏覽器快取清理影響。

**建議您採取的預防與解決方案：**
1. **將網頁版安裝為 PWA（加入主畫面）**：無論 iOS Safari 或 Android Chrome/Edge，安裝到主畫面後的獨立 App 更容易獲得瀏覽器持久化資格，也能避開 Safari 的 7 天自動清理。
2. **保留適度手機剩餘空間**：避免裝置長期處於空間接近全滿的狀態，從根本減少瀏覽器觸發自動清理的機會。
3. **開啟雲端自動備份／同步**：前往「設定 → 雲端備份&同步」連結個人 **Google Drive**（專屬隱藏資料夾）或 **Docker 純自架伺服器**，即使本機資料不幸被瀏覽器清除也能立即還原。
4. **定期匯出本機 JSON 備份**：在「設定 → 資料管理」一鍵匯出完整 JSON 備份檔，留存於電腦或雲端硬碟作為離線保險。
5. **Android 用戶優先選用原生版**：使用 Google Play 原生 App（SQLite 儲存）可獲得最穩定的本機資料保存體驗。
6. **若資料已不幸消失**：請先確認是否開啟了錯誤的瀏覽器或無痕視窗，並檢查是否留有 Google Drive 雲端備份、自架伺服器紀錄或本機 JSON 備份檔可供一鍵還原；切勿立即對空帳本執行「覆寫雲端備份」。

### 端側 AI 語音記帳需要聯網嗎？
僅在**第一次啟用並下載 58M 量化模型至本機 OPFS 快取時**需要網路；下載完成後，語音／文字解析全程在本機 WASM 執行，飛航模式也能正常使用。若裝置空間不足，可隨時於設定頁清除模型快取，系統仍會保留離線規則引擎可用。

---

## Docker 純自架故障排除

以下整理自 `SELF_HOST.md` 最常見的部署症狀與對應解法：

| 症狀 / 錯誤訊息 | 常見原因與排解步驟 |
| --------------- | ------------------ |
| `/api/health` 回傳 `"selfHosted": false` | 尚未設定 `SELF_HOST_ADMIN_TOKEN`，補上（≥ 16 字元）並重新啟動容器即可生效。 |
| 啟動報 `Missing required environment variables` | 純自架模式需同時設定 `SELF_HOST_ADMIN_TOKEN` 與 `DISABLE_GOOGLE_OAUTH=1`。 |
| 網頁版顯示「無法連接到伺服器」 | 依序檢查：1) URL 與埠號是否正確；2) 官方 HTTPS 前端無法連到明文 HTTP 後端（Mixed Content），請配置 HTTPS 反向代理；3) `ALLOWED_ORIGINS` 是否包含前端網域。 |
| 註冊回 `403 Registration is disabled` | 公開註冊預設關閉以保安全。請由管理員於網頁面板或 `admin-cli.js create` 建立帳號，或設定 `SELF_HOST_ALLOW_REGISTER=1`。 |
| 登入回 `401` | PIN 碼輸入錯誤，或伺服器資料庫曾被重置導致舊 Token 失效（重新登入即可）。 |
| 同步 push 回 `403 Device belongs to another account` | 此 `deviceId` 已綁定於其他自架帳號，避免跨帳號資料污染。請確認登入帳號是否正確，或清除該裝置同步綁定狀態。 |
| 同步 push 回 `400 Too many changes` | 單批次推送上限為 5,000 筆變更；App 端會自動分批處理，稍後重試即可。 |
| 置於 Nginx / Caddy 後頻繁遇到 `429 Too Many Requests` | 尚未開啟 `TRUST_PROXY=1`，導致伺服器把反代 IP 當成所有人的 IP 共用限速池。請設 `TRUST_PROXY=1` 並轉發 `X-Forwarded-For`。 |
| 找不到該共用帳本 | 請確認共用代碼（UUID 或前 8 碼）無誤、擁有者已將您的帳號加入成員清單，且該帳本尚未被刪除。 |

---

## 需要更多協助？

如果您遇到未列於本頁的問題，或想提出新功能建議，歡迎前往 [GitHub Issues](https://github.com/ADT109119/jijun/issues) 回報，並附上您的版本號、作業系統／瀏覽器與操作步驟，協助我們更快定位問題。
