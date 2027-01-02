---
title: Self-Hosting Guide (Docker & Node.js)
description: Run Easy Accounting as an all-in-one private Docker container with native SQLite WAL, zero ads, HTTPS reverse proxy, admin CLI, and cross-account family ledgers.
locale: en
docSlug: self-hosting
category: self-host
order: 4
badge: SELF_HOST.md
sourceFile: SELF_HOST.md
keywords: [Docker, Docker Compose, Self-Host, SQLite, WAL, Nginx, Caddy, CORS, TRUST_PROXY, ACCESS_CODE, API, admin-cli]
---

## Architecture Overview

The `server/` directory provides a lightweight **Node.js (≥ 22.13.0)** sync server powered by built-in `node:sqlite` (WAL mode) with zero external database dependencies. It supports two modes (which can run simultaneously):

| Mode | Purpose | Required Env Vars |
| ---- | ------- | ----------------- |
| **Self-Hosted Sync** | Multi-device sync, cloud backups, and cross-account shared ledgers (zero Google dependency) | `SELF_HOST_ADMIN_TOKEN` + `DISABLE_GOOGLE_OAUTH=1` |
| **Google OAuth Proxy** | Proxies Google OAuth token exchange for Google Drive sync on Web | `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` |

- **All-in-One Container**: The official image `adt109119/jijun:latest` bundles an ad-free frontend build (`AD_FREE=1`) and the sync API on the same port.
- **Public Registration Off by Default**: Only the admin can create user accounts via the web Admin Panel or CLI unless explicitly enabled.
- **Private Accounts + Shared Ledgers**: Family members keep separate accounts and private ledgers while collaborating on specific shared ledgers.

---

## Quick Start with Docker Compose (Recommended)

Create `docker-compose.yml` (or use the interactive [Deployment Configurator](#docker-configurator) at the top of this page to toggle options and generate a crypto-random 32-byte token):

```yaml
services:
  easy-accounting:
    image: adt109119/jijun:latest
    container_name: easy-accounting
    restart: unless-stopped
    ports:
      - "8080:8080"
    environment:
      - SELF_HOST_ADMIN_TOKEN=replace_with_64_hex_chars_from_openssl_rand_hex_32
      - DISABLE_GOOGLE_OAUTH=1
      - NO_INDEX=1
      - TRUST_PROXY=0
    volumes:
      - ./data:/app/data
```

Start and verify health:

```bash
# Start container
docker compose up -d

# Verify health (confirm selfHosted: true)
curl http://localhost:8080/api/health
# -> {"status":"ok","service":"easy-accounting-sync","selfHosted":true,"registerEnabled":false,...}
```

Open `http://<your-ip>:8080/` in your browser.

> **First Admin Sign-In**: Go to **Settings → Cloud Backup & Sync → Self-Host Sync**, sign in with username `admin` and PIN equal to your `SELF_HOST_ADMIN_TOKEN`. The bootstrap admin account is created automatically on first launch with an empty database.

---

## Deployment Modes: All-in-One vs. Backend-Only

### Mode A: All-in-One Self-Host (Recommended for NAS / LAN)
- Frontend and API share the exact same origin and port — zero CORS configuration and no browser Mixed Content restrictions, even on private LAN URLs like `http://192.168.1.100:8080`.

### Mode B: Self-Hosted Backend + Official Hosted Frontend (`https://jijun.the-walking-fish.com`)
Want automatic frontend updates from the hosted Web App while storing 100% of your data on your own server?

1. **Whitelist CORS Origins**:
   ```bash
   ALLOWED_ORIGINS=https://jijun.the-walking-fish.com,http://localhost:3000
   ```
2. **HTTPS Required**: Modern browsers block HTTPS pages from calling plain HTTP APIs (Mixed Active Content). Expose your backend over HTTPS via Caddy, Nginx, Cloudflare Tunnel, or Tailscale HTTPS (e.g., `https://sync.yourdomain.com`). *(`http://localhost:8080` is exempt for local development.)*
3. **Connect Inside App**: In **Settings → Cloud Backup & Sync → Server Settings**, enter your HTTPS backend URL and tap **Test Connection**.

---

## Environment Variables Reference

### Server Runtime Environment Variables

| Variable | Required | Default | Description |
| -------- | :------: | ------- | ----------- |
| `SELF_HOST_ADMIN_TOKEN` | Self-Host ✅ | — | Enables self-hosted sync & sets bootstrap `admin` PIN. **Must be ≥ 16 chars; generate 64 hex chars via `openssl rand -hex 32`** |
| `DISABLE_GOOGLE_OAUTH` | Pure Self-Host ✅ | `0` | `1` disables Google OAuth routes so no Google credentials are needed |
| `SELF_HOST_ALLOW_REGISTER` | ❌ | `0` | `1` allows public sign-up. Admin can toggle at runtime in Settings (persisted in DB) |
| `PORT` | ❌ | `8080` | Listening HTTP port |
| `SELF_HOST_DB_PATH` | ❌ | `./data/jijun.db` | SQLite database file path (`/app/data/selfhost.db` in Docker) |
| `SELF_HOST_STATIC_DIR` | ❌ | `/app/static` | Static frontend bundle directory |
| `BACKUP_RETENTION_COUNT` | ❌ | `100` | Max JSON backup snapshots retained per user |
| `ALLOWED_ORIGINS` | ❌ | `*` | Comma-separated CORS origin whitelist. **Set explicit origins in public deployments** |
| `TRUST_PROXY` | ❌ | `0` | Set `1` behind Caddy/Nginx/Cloudflare so rate limits use real client IPs from `X-Forwarded-For` |
| `NO_INDEX` | ❌ | `1` | `1` serves `X-Robots-Tag: noindex, nofollow` and `/robots.txt` to block search indexing |

### Frontend Build Arguments (Docker Build Args)

| Build Arg | Default | Description |
| --------- | ------- | ----------- |
| `AD_FREE` | `1` | Eliminates all AdSense / GPT / AdMob code at compile time |
| `ACCESS_CODE` | empty | Optional UX passcode prompt before loading the app (UX deterrent only, not cryptographic auth) |
| `NO_INDEX` | `1` | Injects `<meta name="robots" content="noindex, nofollow" />` |
| `VITE_SYNC_SERVER_URL` | empty | Pre-fills the default Sync Server URL for new devices |

```bash
docker build -f server/Dockerfile \
  --build-arg AD_FREE=1 \
  --build-arg VITE_SYNC_SERVER_URL=https://sync.yourdomain.com \
  -t jijun-selfhost .
```

---

## HTTPS Reverse Proxy (Caddy / Nginx)

Always run behind HTTPS in production, set `TRUST_PROXY=1` and explicit `ALLOWED_ORIGINS`, and bind the container port to `127.0.0.1:8080:8080`.

### Caddyfile (Automatic TLS)

```nginx
sync.yourdomain.com {
    reverse_proxy 127.0.0.1:8080
}
```

### Nginx Example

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

## SQLite WAL Hot & Cold Backups

Because SQLite runs in WAL mode, avoid raw `cp` while the container is active. Use SQLite’s `.backup` command for consistent online snapshots:

```bash
# Online hot backup (Recommended)
docker compose exec easy-accounting sqlite3 /app/data/selfhost.db ".backup /tmp/selfhost.db"
docker cp easy-accounting:/tmp/selfhost.db ./backup-$(date +%F).db

# Offline cold backup
docker compose stop easy-accounting
docker cp easy-accounting:/app/data/selfhost.db ./backup-$(date +%F).db
docker compose start easy-accounting
```

---

## Admin CLI & Family Accounts

Manage users without opening the web UI using `admin-cli.js` (supports `--pin-file <path>` to keep PINs out of shell history):

```bash
# List accounts
docker compose exec easy-accounting node src/admin-cli.js list

# Create an account (username: 2-32 chars, PIN: 4-64 chars)
docker compose exec easy-accounting node src/admin-cli.js create --username family1 --pin your-strong-pin

# Reset PIN / delete account / disable public registration
docker compose exec easy-accounting node src/admin-cli.js reset-pin --username family1 --pin new-pin
docker compose exec easy-accounting node src/admin-cli.js delete --username family1
docker compose exec easy-accounting node src/admin-cli.js set-register --disable
```

---

## Running Directly with Node.js (No Docker)

Requires **Node.js ≥ 22.13.0** (`node:sqlite`):

```bash
# 1. Build ad-free frontend
AD_FREE=1 npm run build

# 2. Launch sync server serving frontend on the same port
cd server
export SELF_HOST_ADMIN_TOKEN=$(openssl rand -hex 32)
export DISABLE_GOOGLE_OAUTH=1
export PORT=8080
export SELF_HOST_DB_PATH=./data/jijun.db
export SELF_HOST_STATIC_DIR=../dist
node src/standalone.js
```

---

## Core REST API Endpoints

| Group | Method | Path | Summary |
| ----- | ------ | ---- | ------- |
| Health | `GET` | `/api/health` | Status, `selfHosted`, and `registerEnabled` flags |
| Auth | `POST` | `/api/selfhost/register` / `login` / `logout` | Account auth & instant Bearer token revocation (SHA-256 hashed, 90-day TTL) |
| Sync | `POST` / `GET` | `/api/selfhost/push` · `/api/selfhost/pull` | Push batches (≤ 5,000 items) & pull incremental changes from other devices |
| Backups | `GET` / `POST` / `DELETE` | `/api/selfhost/backups` | Upload, list, download, and delete JSON snapshots |
| Shared | `GET` / `POST` / `PUT` | `/api/selfhost/shared` · `/shared/lookup` | Create shared ledgers, resolve invite codes, and manage members |
| Admin | `GET` / `POST` / `DELETE` | `/api/selfhost/admin/users` | Admin account provisioning, PIN reset, deletion, and registration toggle |
