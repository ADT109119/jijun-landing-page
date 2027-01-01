---
title: 快速開始 & 安裝指南
description: 免註冊直接開啟網頁版（PWA），將輕鬆記帳安裝到手機或桌面，並了解 Android 原生版 4 款桌面小工具與離線資料架構。
locale: zh-TW
docSlug: getting-started
category: guide
order: 1
badge: 新手必讀
keywords: [快速開始, 安裝, PWA, Android, Google Play, Widget, 載具, 離線, IndexedDB]
---

## 三種使用方式

**輕鬆記帳（Easy Accounting）** 採用 100% 本機優先（Local-First）架構，所有帳本、帳戶與交易紀錄預設儲存在您自己裝置的瀏覽器 `IndexedDB`（或 Android 原生儲存空間）中——**無須註冊帳號、核心功能永久免費、斷網也能秒速記帳**。

| 平台 | 取得方式 | 適合情境 |
| ---- | -------- | -------- |
| **網頁版 PWA** | 直接開啟 [jijun.the-walking-fish.com](https://jijun.the-walking-fish.com) | 跨裝置免安裝即開即用、iOS / Windows / macOS / Linux |
| **Android 原生版** | Google Play 商店（準備上架中） | 需要 4 款原生桌面小工具（含發票載具條碼）、本地通知提醒 |
| **Docker 純自架** | `adt109119/jijun:latest` | 家用 NAS / VPS 私有雲、完全零廣告、獨立 SQLite 同步 |

> **資料 100% 相容**：無論您從網頁版、Android 版或自架版開始，JSON 備份檔與同步格式完全互通，日後隨時可無痛切換。

---

## 將網頁版安裝為獨立 App（PWA）

將網頁版安裝為 PWA 後，您將獲得近似原生 App 的獨立視窗、全離線開啟體驗與更穩定的本機資料保留：

> **防資料清除小提醒**：網頁版使用瀏覽器 `IndexedDB` 儲存資料；當手機空間接近全滿時，多數瀏覽器可能自動清除未安裝或非持久化的網站資料（iOS Safari 對超過 7 天未開的未安裝網頁亦同）。建議**將網頁版加入主畫面／安裝為 PWA**，並搭配 Google Drive／自架同步或定期 JSON 備份；詳見 [常見問題與故障排除](/docs/faq-troubleshooting/)。

### iOS（Safari）
1. 使用 Safari 開啟 `https://jijun.the-walking-fish.com`。
2. 點選底部工具列的 **「分享」** 圖示。
3. 往下滑選擇 **「加入主畫面」** → 點選 **「新增」**。

### Android（Chrome / Edge）
1. 使用 Chrome 或 Edge 開啟網頁版。
2. 點擊網址列或右上角選單的 **「安裝應用程式」／「加到主畫面」**。
3. 若為 Android 用戶，也推薦於正式上架後透過 Google Play 取得原生版，解鎖桌面 Widget。

### Windows / macOS 桌面端（Chrome / Edge）
1. 開啟網頁版後，點擊網址列右側的 **「安裝應用程式」** 圖示。
2. 安裝後支援單一視窗防呆啟動（`focus-existing`），Windows 11 亦可整合桌面小工具板（Widget Board）。

---

## Android 原生版 4 款桌面小工具（Widgets）

Android 原生版（Capacitor 封裝）提供 4 款免開 App 即可在桌面操作的實用小工具：

1. **發票載具條碼**：在主畫面直接顯示個人手機條碼（Code 39），超商與賣場結帳一秒出示。
2. **今日收支與本月預算**：即時掌握當日花費、本月結餘與剩餘預算水位，點一下即可快速補記。
3. **快速分類記帳**：直接從桌面點選常用支出分類進入輸入頁，減少頁面層層切換。
4. **桌面月曆金流**：不用打開 App 就能在桌面檢視當月每日花費分布。

### 新增桌面小工具步驟
長按 Android 主畫面空白處 → 選擇 **「小工具（Widgets）」** → 找到 **「輕鬆記帳」** → 拖曳想要的樣式到主畫面即可。

---

## 首次記帳建議設定流程

1. **建立常用帳戶**：前往「帳戶」建立現金、常用銀行與信用卡（可設定結帳日、繳款日與信用額度）。
2. **設定每月預算**：在首頁或設定頁填入每月預算上限，首頁即會顯示動態液態水位進度。
3. **釘選最常用帳戶與分類**：將日常最常使用的帳戶釘選，記帳時一鍵帶入、並於餘額不足時主動防呆提醒。
4. **建立定期備份習慣**：可隨時匯出本機 JSON 備份，或前往「設定 → 雲端備份&同步」連結個人 Google Drive 或自架同步伺服器。
