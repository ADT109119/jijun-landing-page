---
title: FAQ & Troubleshooting
description: Quick answers for Web-to-Android migration, offline AI model caching, Google Drive sync, and common Docker self-hosting errors.
locale: en
docSlug: faq-troubleshooting
category: support
order: 7
keywords: [FAQ, troubleshooting, data loss, missing data, IndexedDB, eviction, low storage, persist, SQLite, CORS, Mixed Content, "403", "401", AI model, OPFS, migration]
---

## General Usage & Data Migration

### Can I start on the Web App (PWA) now and migrate to Google Play later?
**Yes — 100% seamlessly.** Both platforms use identical data schemas. You can migrate via:
1. **Cloud Sync**: Sign into Google Drive or your Docker Self-Host server on the Web App, sync once, then sign into the same account on Android.
2. **Offline JSON Transfer**: Export a JSON backup from **Settings → Data Management** on Web and import it on Android.

### Why did my ledger appear empty after switching browsers or using Incognito mode?
Easy Accounting Web stores data locally inside the active browser’s `IndexedDB`. Private/Incognito sessions wipe storage on exit, and separate browsers do not share `IndexedDB`. Avoid using Incognito mode for daily tracking and keep periodic JSON backups or enable cloud sync.

### Can Web App (IndexedDB) data be deleted automatically when my phone is nearly full? How do I prevent it?
**Yes, there is a small chance — and you can virtually eliminate the risk with a few simple steps.**

The Web App (PWA) stores your ledger inside browser `IndexedDB`. When your phone or computer is **nearly out of storage**, most browsers (Chrome, Edge, Brave, Safari) perform automatic *storage eviction* and purge non-persistent website data — including `IndexedDB`. On iOS Safari, un-installed websites that aren’t opened for ~7 days may also have script-writable storage cleared.

**Built-in protections in Easy Accounting:**
- **Automatic Persistent Storage Request**: On every launch, the Web App calls `navigator.storage.persist()` to ask your browser to protect this origin from automatic eviction (approval depends on browser heuristics and PWA installation).
- **Native SQLite on Android (since v2.1.9.7)**: The native Android app moved from WebView `IndexedDB` to native SQLite (`WAL`), isolating your data from browser cache eviction.

**Recommended solutions to stay protected:**
1. **Install the Web App as a PWA (Add to Home Screen)**: Installed PWAs receive stronger retention guarantees in Chromium and bypass Safari’s 7-day un-installed site purge.
2. **Maintain free device storage**: Avoid leaving your phone nearly 100% full so the OS and browser aren’t forced into aggressive cache eviction.
3. **Enable automatic cloud backup / sync**: Connect personal **Google Drive** (private `appDataFolder`) or your **Docker self-hosted sync server** under **Settings → Cloud Backup & Sync** so you can restore instantly if local storage is ever wiped.
4. **Export periodic JSON backups**: Save an offline JSON snapshot from **Settings → Data Management** to your computer or cloud storage.
5. **Use the native Android app if you’re on Android**: Google Play’s native SQLite storage offers the strongest local durability.
6. **If your data appears missing**: First verify you aren’t in a different browser or Private/Incognito tab, and **avoid overwriting cloud backups with an empty ledger**. Restore from Google Drive, your self-hosted server, or a saved JSON backup instead.

### Does on-device AI voice logging require an internet connection?
Only **once** during the initial download of the compact 58M quantized model into local OPFS cache. Once cached, inference runs completely offline via WebAssembly. You can clear the model cache anytime in Settings and still rely on the deterministic offline rule parser.

---

## Docker Self-Hosting Troubleshooting

Common deployment symptoms and fixes distilled from `SELF_HOST.md`:

| Symptom / Error | Root Cause & Resolution |
| --------------- | ----------------------- |
| `/api/health` returns `"selfHosted": false` | `SELF_HOST_ADMIN_TOKEN` is missing. Set a ≥ 16-char token and restart the container. |
| Startup fails with `Missing required environment variables` | Pure self-host mode requires both `SELF_HOST_ADMIN_TOKEN` and `DISABLE_GOOGLE_OAUTH=1`. |
| Web App reports "Cannot connect to server" | Check: 1) URL & port; 2) HTTPS frontend cannot call plain HTTP backends (Mixed Content) — put an HTTPS proxy in front; 3) include the frontend origin in `ALLOWED_ORIGINS`. |
| Register returns `403 Registration is disabled` | Public sign-ups are disabled by default. Create accounts via the Admin Panel or `admin-cli.js create`, or enable `SELF_HOST_ALLOW_REGISTER=1`. |
| Login returns `401` | Incorrect PIN, or the SQLite DB was reset (invalidating old tokens — sign in again). |
| Push returns `403 Device belongs to another account` | That `deviceId` is already bound to a different self-hosted user to prevent cross-account injection. Verify the account or reset sync binding on that device. |
| Push returns `400 Too many changes` | Single push batch limit is 5,000 changes; the client automatically batches recent updates — retry sync. |
| Frequent `429 Too Many Requests` behind Nginx / Caddy | `TRUST_PROXY=1` is not set, causing all requests to share the reverse proxy’s IP rate-limit bucket. Enable `TRUST_PROXY=1` and forward `X-Forwarded-For`. |
| Shared ledger not found | Verify the invite code (UUID or first 8 chars), confirm the owner added your username as a member, and ensure the ledger was not deleted. |

---

## Still Need Help?

Open an issue on [GitHub Issues](https://github.com/ADT109119/jijun/issues) with your app version, OS/browser details, and steps to reproduce so we can help quickly.
