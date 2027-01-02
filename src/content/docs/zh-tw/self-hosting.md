---
title: Docker 純自架部署手冊
description: 將輕鬆記帳前後端一體部署在自己的 NAS 或 VPS 上：原生 SQLite WAL 資料庫、零廣告、HTTPS 反向代理、管理 CLI 與家人各自帳號共用帳本。
locale: zh-TW
docSlug: self-hosting
category: self-host
order: 4
badge: SELF_HOST.md
sourceFile: SELF_HOST.md
keywords: [Docker, Docker Compose, 自架, Self-Host, SQLite, WAL, Nginx, Caddy, CORS, TRUST_PROXY, ACCESS_CODE, API, admin-cli]
---

## 系統架構與特色

`server/` 目錄是一個輕量級 **Node.js（≥ 22.13.0）同步伺服器**，使用 Node 內建原生 `node:sqlite`（WAL 模式），零外部資料庫依賴，並支援兩種模式（可同時啟用）：

| 模式 | 用途 | 必要環境變數 |
| ---- | ---- | ------------ |
| **純自架同步（Self-Hosted Sync）** | 多裝置同步、雲端備份、跨帳號共用帳本（完全不綁 Google） | `SELF_HOST_ADMIN_TOKEN` + `DISABLE_GOOGLE_OAUTH=1` |
| **Google OAuth Proxy** | 代理 Google OAuth Token 交換，讓前端可使用 Google Drive 同步 | `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` |

- **前後端一體**：官方 Docker 映像檔 `adt109119/jijun:latest` 已內建無廣告前端（`AD_FREE=1`），單一埠號即可同時提供完整網頁介面與同步 API。
- **公開註冊預設關閉**：預設僅管理員可透過網頁「管理員：帳號管理」或 CLI 建立帳號，避免外部陌生人註冊。
- **跨帳號共用帳本**：每位家人擁有各自帳號與隱私，僅針對指定帳本（如「家庭支出」）進行跨帳號同步。

---

## 快速開始：Docker Compose（推薦）

建立 `docker-compose.yml`（亦可直接使用本頁上方的 [自架部署參數設定器](#docker-configurator) 勾選參數並一鍵產生隨機 32-byte Token）：

```yaml
services:
  easy-accounting:
    image: adt109119/jijun:latest
    container_name: easy-accounting
    restart: unless-stopped
    ports:
      - "8080:8080"
    environment:
      - SELF_HOST_ADMIN_TOKEN=請替換為_openssl_rand_-hex_32_產生的64碼隨機字串
      - DISABLE_GOOGLE_OAUTH=1
      - NO_INDEX=1
      - TRUST_PROXY=0
    volumes:
      - ./data:/app/data
```

啟動與健康檢查：

```bash
# 啟動容器
docker compose up -d

# 健康檢查（確認 selfHosted 為 true）
curl http://localhost:8080/api/health
# -> {"status":"ok","service":"easy-accounting-sync","selfHosted":true,"registerEnabled":false,...}
```

啟動後直接瀏覽 `http://你的IP:8080/` 即可使用。

> **首次管理員登入**：前往「設定 → 雲端備份&同步 → 自架同步」，帳號填入 `admin`，PIN 碼即為 `SELF_HOST_ADMIN_TOKEN` 的值。Bootstrap admin 帳號會在首次啟動且資料庫為空時自動建立。

---

## 兩種部署模式：前後端一體 vs 僅自架後端

### 模式 A：前後端一體自架（預設，推薦 NAS / 內網）
- 前後端同源同埠，完全無跨域（CORS）或瀏覽器 Mixed Content 問題。
- 即使在純區網（如 `http://192.168.1.100:8080`）也可順暢存取。

### 模式 B：僅自架後端 + 搭配官方前端（`https://jijun.the-walking-fish.com`）
如果您想直接使用官方託管前端取得最新介面，同時將資料 100% 留在自己的伺服器：

1. **設定 CORS 白名單**：在後端 `.env` 加入：
   ```bash
   ALLOWED_ORIGINS=https://jijun.the-walking-fish.com,http://localhost:3000
   ```
2. **必須配置 HTTPS**：現代瀏覽器嚴格封鎖 HTTPS 網頁連線至明文 HTTP API（Mixed Active Content）。請務必透過 Caddy、Nginx、Cloudflare Tunnel 或 Tailscale HTTPS 提供 `https://sync.yourdomain.com`。（例外：`http://localhost:8080` 本機測試不受限。）
3. **App 內連線**：在「設定 → 雲端備份&同步 → 伺服器設定」填入自架 HTTPS 網址並點擊「測試伺服器連線」。

---

## 環境變數完整參考

### 執行期環境變數（Server Runtime）

| 變數 | 必要 | 預設值 | 說明 |
| ---- | :--: | ------ | ---- |
| `SELF_HOST_ADMIN_TOKEN` | 自架 ✅ | — | 啟用自架同步並作為 `admin` 登入 PIN。**須 ≥ 16 字元，強烈建議用 `openssl rand -hex 32`** |
| `DISABLE_GOOGLE_OAUTH` | 純自架 ✅ | `0` | 設為 `1` 停用 Google OAuth 路由，不需 Google 憑證即可啟動 |
| `SELF_HOST_ALLOW_REGISTER` | ❌ | `0` | `1` 開放公開註冊；admin 登入後可於網頁設定即時切換（寫入 DB 覆寫 env） |
| `PORT` | ❌ | `8080` | 伺服器監聽埠號 |
| `SELF_HOST_DB_PATH` | ❌ | `./data/jijun.db` | SQLite 資料庫路徑（Docker 內對應 `/app/data/selfhost.db`） |
| `SELF_HOST_STATIC_DIR` | ❌ | `/app/static` | 內建前端靜態目錄 |
| `BACKUP_RETENTION_COUNT` | ❌ | `100` | 每位使用者保留的應用備份快照筆數 |
| `ALLOWED_ORIGINS` | ❌ | `*` | CORS 允許來源（逗號分隔）。**對外公網請務必填明確域名白名單** |
| `TRUST_PROXY` | ❌ | `0` | 置於反向代理後方時**務必設為 `1`**，以正確識別真實客戶端 IP 進行限速 |
| `NO_INDEX` | ❌ | `1` | 預設 `1` 注入 `X-Robots-Tag: noindex, nofollow` 與 `/robots.txt` 阻擋搜尋引擎收錄 |

### 前端建置參數（Docker Build Args）

自行從原始碼建置映像檔時可額外傳入：

| 建置參數 | 預設值 | 說明 |
| -------- | ------ | ---- |
| `AD_FREE` | `1` | 編譯期移除所有廣告模組與腳本（Dead-Code Elimination） |
| `ACCESS_CODE` | 空 | 選配的前端存取密碼門檻（UX 防誤翻用，非安全認證機制） |
| `NO_INDEX` | `1` | 於前端 HTML 注入 `noindex, nofollow` meta 標籤 |
| `VITE_SYNC_SERVER_URL` | 空 | 預填 App 內的「預設伺服器地址」（例如 `https://sync.yourdomain.com`） |

```bash
docker build -f server/Dockerfile \
  --build-arg AD_FREE=1 \
  --build-arg VITE_SYNC_SERVER_URL=https://sync.yourdomain.com \
  -t jijun-selfhost .
```

---

## HTTPS 反向代理設定（Caddy / Nginx）

對外開放時請務必啟用 HTTPS，並在 `.env` 設定 `TRUST_PROXY=1`、`ALLOWED_ORIGINS=https://sync.yourdomain.com`，且建議綁定 `127.0.0.1:8080:8080` 防止繞過反代直連容器。

### Caddyfile（自動簽發 TLS 憑證）

```nginx
sync.yourdomain.com {
    reverse_proxy 127.0.0.1:8080
}
```

### Nginx 範例

```nginx
server {
    server_name sync.yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## SQLite WAL 線上熱備份與冷備份

由於 SQLite 預設運作於 WAL 模式，**不建議在容器運行時直接 `cp` DB 檔**，請使用 `.backup` 執行一致的線上熱備份：

```bash
# 線上熱備份（推薦）
docker compose exec easy-accounting sqlite3 /app/data/selfhost.db ".backup /tmp/selfhost.db"
docker cp easy-accounting:/tmp/selfhost.db ./backup-$(date +%F).db

# 或停機冷備份
docker compose stop easy-accounting
docker cp easy-accounting:/app/data/selfhost.db ./backup-$(date +%F).db
docker compose start easy-accounting
```

---

## 管理員 CLI 與家人帳號管理

免開網頁即可透過 `admin-cli.js` 管理使用者帳號與註冊開關（支援 `--pin-file <path>` 避免 PIN 殘留於 shell history）：

```bash
# 列出所有帳號
docker compose exec easy-accounting node src/admin-cli.js list

# 為家人建立專屬帳號（username 2-32 字元，PIN 4-64 字元）
docker compose exec easy-accounting node src/admin-cli.js create --username family1 --pin your-strong-pin

# 重置 PIN / 刪除帳號 / 關閉公開註冊
docker compose exec easy-accounting node src/admin-cli.js reset-pin --username family1 --pin new-pin
docker compose exec easy-accounting node src/admin-cli.js delete --username family1
docker compose exec easy-accounting node src/admin-cli.js set-register --disable
```

---

## 無 Docker：Node.js 直接運行

需要 **Node.js ≥ 22.13.0**（支援內建 `node:sqlite`）：

```bash
# 1. 建置無廣告前端
AD_FREE=1 npm run build

# 2. 啟動同步伺服器並同埠提供前端靜態檔
cd server
export SELF_HOST_ADMIN_TOKEN=$(openssl rand -hex 32)
export DISABLE_GOOGLE_OAUTH=1
export PORT=8080
export SELF_HOST_DB_PATH=./data/jijun.db
export SELF_HOST_STATIC_DIR=../dist
node src/standalone.js
```

---

## 核心 REST API 端點速查

| 類別 | Method | Path | 說明 |
| ---- | ------ | ---- | ---- |
| 系統 | `GET` | `/api/health` | 健康檢查（回傳 `selfHosted`、`registerEnabled`） |
| 帳號 | `POST` | `/api/selfhost/register` / `login` / `logout` | 註冊、登入、即時撤銷 Bearer Token（90 天有效，SHA-256 雜湊儲存） |
| 同步 | `POST` / `GET` | `/api/selfhost/push` · `/api/selfhost/pull` | 推送變更（單批 ≤ 5000 筆）與拉取其他裝置增量變更 |
| 備份 | `GET` / `POST` / `DELETE` | `/api/selfhost/backups` | 備份快照上傳、清單、下載與刪除 |
| 共用 | `GET` / `POST` / `PUT` | `/api/selfhost/shared` · `/shared/lookup` | 建立共用帳本、代碼查詢、邀請與移除成員 |
| 管理 | `GET` / `POST` / `DELETE` | `/api/selfhost/admin/users` | 管理員建帳、重置 PIN、刪帳與公開註冊開關（須 admin token） |
