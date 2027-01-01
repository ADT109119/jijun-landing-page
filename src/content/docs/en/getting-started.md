---
title: Getting Started & Installation
description: Launch Easy Accounting immediately as a Web PWA with zero sign-up, install it on mobile or desktop, and set up Android’s 4 native home-screen widgets.
locale: en
docSlug: getting-started
category: guide
order: 1
badge: Start Here
keywords: [getting started, install, PWA, Android, Google Play, widget, barcode, offline, IndexedDB]
---

## Three Ways to Run Easy Accounting

**Easy Accounting** is built with a 100% **Local-First** architecture. Your ledgers, accounts, and transactions live directly inside your device’s browser `IndexedDB` (or native Android storage) — **no sign-up required, free core features with zero subscriptions, and instant offline logging**.

| Platform | How to Access | Best For |
| -------- | ------------- | -------- |
| **Web App (PWA)** | Open [jijun.the-walking-fish.com](https://jijun.the-walking-fish.com) | Zero-install instant tracking on iOS, Android, Windows, macOS, and Linux |
| **Android Native App** | Google Play Store (in review) | 4 native home-screen widgets (including e-invoice barcode) & local reminders |
| **Docker Self-Hosted** | `adt109119/jijun:latest` | Home NAS / VPS private cloud, 100% ad-free bundle, self-owned SQLite sync |

> **100% Data Parity**: JSON backups and sync logs share the exact same format across Web PWA, Android, and Docker Self-Host, so you can move between platforms anytime without losing a single record.

---

## Installing the Web App as a PWA

Installing Easy Accounting as a Progressive Web App gives you a standalone app window, instant offline cold-start, and more durable local browser storage:

> **Storage Eviction Tip**: The Web App stores records in browser `IndexedDB`. When device storage is nearly full, browsers may automatically evict non-persistent site data (and iOS Safari may purge un-installed sites unused for ~7 days). **Installing as a PWA** alongside Google Drive, self-hosted sync, or periodic JSON backups protects your ledger; see [FAQ & Troubleshooting](/en/docs/faq-troubleshooting/) for details.

### iOS (Safari)
1. Open `https://jijun.the-walking-fish.com` in Safari.
2. Tap the **Share** button in the bottom toolbar.
3. Scroll down and select **Add to Home Screen** → tap **Add**.

### Android (Chrome / Edge)
1. Open the Web App in Chrome or Edge.
2. Tap **Install app** or **Add to Home screen** from the address bar or browser menu.
3. For native home-screen widgets, install the Google Play Android release once live.

### Desktop (Windows / macOS — Chrome / Edge)
1. Click the **Install App** icon at the right edge of the address bar.
2. Installed desktop PWAs support single-instance focus protection (`focus-existing`), and Windows 11 users can also pin the companion Widget Board view.

---

## 4 Native Android Home-Screen Widgets

The Capacitor-powered Android release includes 4 lightweight home-screen widgets so you can finish everyday tasks without even opening the app:

1. **E-Invoice Carrier Barcode**: Displays your Taiwan mobile carrier barcode (Code 39) right on the home screen for 1-second store checkout.
2. **Daily Balance & Monthly Budget**: Shows today’s expenses, monthly net balance, and remaining budget wave with one-tap quick logging.
3. **Quick Category Shortcuts**: Jump straight into your top spending categories with zero menu navigation.
4. **Calendar Cash Flow**: Glance at daily spending distribution across the current month right from your desktop.

### Adding a Widget on Android
Long-press an empty space on your Android home screen → tap **Widgets** → find **Easy Accounting** → drag your preferred widget onto the screen.

---

## Recommended First-Time Setup

1. **Create Your Accounts**: Add Cash, primary Bank accounts, and Credit Cards (configure billing cycle cut-off date, payment due date, and credit limit).
2. **Set a Monthly Budget**: Configure your monthly budget cap to activate the live liquid budget wave on the home screen.
3. **Pin Frequent Accounts**: Pin your everyday payment accounts for instant pre-selection and smart low-balance / over-limit guardrails.
4. **Choose Your Backup Strategy**: Export a local JSON snapshot anytime, or connect personal Google Drive / Docker Self-Host in **Settings → Cloud Backup & Sync**.
