---
title: Sync, Backup & Shared Ledgers
description: Compare local JSON/CSV backups, progressive Google Drive sync, cross-account shared ledgers, and full user-controlled data deletion.
locale: en
docSlug: sync-and-backup
category: guide
order: 3
keywords: [backup, sync, Google Drive, JSON, CSV, shared ledger, family ledger, privacy, data deletion]
---

## Three Data Ownership Modes

Choose the privacy and synchronization model that fits your workflow best:

| Mode | Where Data Lives | Account Required | Multi-Device Sync | Shared Ledgers |
| ---- | ---------------- | :--------------: | :---------------: | :------------: |
| **Pure Local Offline** | Device `IndexedDB` + manual JSON/CSV | None | Manual export/import | N/A |
| **Google Drive** | Your personal Google Drive | Google Account | Supported | Supported |
| **Docker Self-Hosted** | Your server’s SQLite database | Custom username + PIN | Supported | Supported |

> **Why Backups Matter**: Browser `IndexedDB` on a pure-local Web App can still be evicted under severe low-storage conditions, accidental cache clears, or iOS Safari’s 7-day un-installed site purge (even though Easy Accounting automatically requests `navigator.storage.persist()`). Enabling Google Drive, Docker self-hosting, or periodic JSON backups keeps your records completely safe — see [FAQ & Troubleshooting](/en/docs/faq-troubleshooting/).

> **Single Active Sync Channel**: Only one cloud sync channel (Google Drive or Self-Host) runs at a time. Signing into a self-hosted server automatically signs out of Google Drive sync so histories never cross-pollinate.

---

## Local Backups & Exports

Available anytime under **Settings → Data Management**:

- **Full JSON Backup**: Exports all ledgers, accounts, records, categories, debts, and preferences into a portable JSON file.
- **One-Click JSON Restore**: Seamlessly migrate to a new phone, switch browsers, or move between Web PWA and Android.
- **CSV Export**: Export tabular records for Excel, Google Sheets, Numbers, or tax preparation.

---

## Google Drive Backup & Progressive Scopes

Easy Accounting enforces **progressive least-privilege OAuth scopes**:

1. **Personal Backup & Sync**: Requests only app-scoped storage (`drive.appdata` / dedicated app backup scope) by default — Easy Accounting **cannot read unrelated files in your Google Drive**.
2. **Enabling Shared Ledgers**: Only when you explicitly turn on multi-user shared ledgers does the app request the additional shared-file scope.
3. **Sync Engine**: Supports one-tap backup, historical snapshot restore, scheduled auto-backup, and append-only change-log multi-device sync.

---

## Multi-User Shared Ledgers (Family / Partner / Travel)

Both Google Drive mode and Docker Self-Hosted mode let members share **one specific ledger** (e.g., *"Household Expenses"*) while keeping every other personal ledger 100% isolated:

1. **Share a Ledger**: Open **Ledgers** → choose the target ledger → tap **Share Ledger**.
2. **Invite Collaborators**:
   - **Google Drive Mode**: Share via invite link / authorized Drive collaborator.
   - **Self-Hosted Mode**: Invite by **username** (no email required) and generate a share code (UUID / first 8 chars / QR code).
3. **Join on Collaborator’s Device**: Tap **Join Shared Ledger**, enter the code, and changes merge automatically across members.

> **Maintenance Tip**: Shared ledgers use full comparison change logs to guarantee zero dropped edits. For long-running ledgers with tens of thousands of edits, periodically unshare and re-share to compact the log.

---

## Complete Data Deletion

You remain in full control of erasing your data without contacting the developer:

- **Local Data**: Clear storage inside **Settings → Data Management**, clear site data in your browser, or uninstall the Android app.
- **Google Drive Data**: Delete app backup files inside the app and revoke Easy Accounting’s access in your Google Account security settings.
- **Self-Hosted Data**: Have your server admin remove the account via the web Admin Panel or `admin-cli.js delete --username <name>`, which purges the account, device registrations, sync logs, and backups.
