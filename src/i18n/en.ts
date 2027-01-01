import type { SiteDictionary } from './types';

export const en: SiteDictionary = {
  locale: 'en',
  htmlLang: 'en',
  brandName: 'Easy Accounting',
  seo: {
    homeTitle: 'Easy Accounting — Free, Offline-First Personal Finance App & PWA',
    homeDescription:
      'A calm, privacy-first personal finance app with zero subscription paywalls. Features on-device offline AI voice entry, true credit card billing & installments, Monte Carlo retirement simulation, Android widgets, Google Drive shared ledgers, and Docker self-hosted sync.',
    roadmapTitle: 'Product Roadmap — Easy Accounting',
    roadmapDescription:
      'Explore Easy Accounting’s transparent product roadmap through v2.1.10.2: Google Play Android launch, on-device AI Protocol v2.1 improvements, upcoming multi-language support and charts, plus our real shipped history since v2.0.',
    privacyTitle: 'Privacy Policy — Easy Accounting',
    privacyDescription:
      'Learn how Easy Accounting protects your financial privacy with local-first IndexedDB storage, on-device offline AI, progressive Google Drive scopes, optional Docker self-hosting, and complete data deletion instructions.',
    licenseTitle: 'License & Open Source Notices — Easy Accounting',
    licenseDescription:
      'Read the MIT source code license, visual asset copyright notice, and third-party open-source library attributions for Easy Accounting.',
  },
  nav: {
    features: 'Features',
    ecosystem: 'Ecosystem',
    selfHost: 'Self-Host',
    compare: 'Compare',
    faq: 'FAQ',
    roadmap: 'Roadmap',
    docs: 'Docs',
    githubLabel: 'GitHub Open Source',
    openWebApp: 'Open Web App',
    switchLocaleLabel: '繁體中文',
    switchLocaleShort: '繁中',
    menuToggle: 'Toggle navigation menu',
  },
  cta: {
    webAppPrimary: 'Launch Web App (PWA)',
    webAppHint: 'No account required — open in your browser and start tracking immediately',
    playStoreComingSoon: 'Coming Soon on Google Play',
    playStoreComingSoonSub: 'COMING SOON ON',
    playStoreBeta: 'Join Android Early Access',
    playStoreBetaSub: 'EARLY ACCESS ON',
    playStoreLive: 'Get it on Google Play',
    playStoreLiveSub: 'GET IT ON',
    playStoreNotice:
      'The Android release is currently preparing for Google Play. Start tracking on the Web App (PWA) today and sync seamlessly via Google Drive or JSON backup anytime.',
  },
  hero: {
    versionLabel: 'Release',
    eyebrow: 'Personal finance that puts control back in your hands',
    headlineLine1: 'Calm personal finance,',
    headlineLine2Prefix: 'free, offline, and ',
    headlineLine2Accent: 'truly yours',
    headlineLine2Suffix: '.',
    subheadline:
      'Open and record in seconds. From everyday expenses, real credit card billing & installments, to on-device offline AI voice logging, Monte Carlo retirement planning, and multi-user shared ledgers — every core feature is free with zero subscription walls.',
    promises: ['No sign-up required', 'Local-first privacy', 'Free core features'],
    slotCaption: 'Available as an Android app and cross-platform PWA with 100% compatible data.',
    slides: [
      {
        slotId: 'heroHome',
        tabLabel: '01 Budget Wave',
        topKicker: 'MONTHLY OVERVIEW',
        topTitle: 'Liquid Budget & Balance',
        bottomKicker: 'LOCAL FIRST',
        bottomTitle: 'Log Offline in Seconds',
      },
      {
        slotId: 'androidWidgets',
        tabLabel: '02 Widgets',
        topKicker: 'NATIVE ANDROID',
        topTitle: 'Instant E-Invoice Barcode',
        bottomKicker: '4 HOME WIDGETS',
        bottomTitle: 'Glance Budget & Calendar',
      },
      {
        slotId: 'featureOffline',
        tabLabel: '03 Quick Entry',
        topKicker: 'FAST INPUT',
        topTitle: 'Built-In Calculator Keypad',
        bottomKicker: 'SMART GUARDS',
        bottomTitle: 'Pinned Accounts & Alerts',
      },
    ],
  },
  signalStrip: [
    { icon: 'open', title: 'MIT Open Source', subtitle: 'Transparent & auditable' },
    { icon: 'offline', title: '100% Offline-First', subtitle: 'Zero CDN · Works anywhere' },
    { icon: 'privacy', title: 'Local Ownership', subtitle: 'No sign-up · No lock-in' },
    { icon: 'free', title: 'Free Core Features', subtitle: 'No subscription paywalls' },
  ],
  androidWidgets: {
    eyebrow: 'NATIVE ANDROID EXPERIENCE ON GOOGLE PLAY',
    titleLine1: 'Glance at your budget and log expenses ',
    titleAccent: 'right from your home screen.',
    description:
      'Alongside smooth native performance and local reminders, the Android release ships with 4 dedicated home screen widgets built for everyday convenience.',
    widgets: [
      {
        icon: 'barcode',
        title: 'E-Invoice Carrier Barcode',
        description: 'Display your personal carrier barcode right on the home screen for instant checkout scanning in Taiwan.',
      },
      {
        icon: 'wallet',
        title: 'Daily Balance & Budget',
        description: 'Track today’s spending, monthly balance, and remaining budget wave at a glance with one-tap quick logging.',
      },
      {
        icon: 'bolt',
        title: 'Quick Category Shortcuts',
        description: 'Jump straight into your most-used categories from the home screen without navigating through menus.',
      },
      {
        icon: 'calendar',
        title: 'Calendar Cash Flow',
        description: 'View your monthly daily spending distribution directly on your desktop without even opening the app.',
      },
    ],
    pwaNote: 'On iOS or desktop? Install the Web App as a PWA with single-instance protection, SMS share target parsing, and Windows 11 Widget Board support.',
  },
  coreFeatures: {
    eyebrow: '01 · CORE CAPABILITIES',
    titleLine1: 'Finance doesn’t need to feel heavy — ',
    titleAccent: 'clarity is enough.',
    subtitle:
      'Wrapped in quiet Japanese editorial whitespace while rigorously handling credit cards, offline AI privacy, bill splitting, and long-term retirement math.',
    cards: {
      offlineKeypad: {
        index: '01',
        kicker: 'OFFLINE-FIRST & QUICK ENTRY',
        title: 'Log a transaction in three effortless taps',
        summary:
          'All data lives locally in IndexedDB with zero third-party CDNs on first load. Underground, in-flight, or abroad — tracking stays instant.',
        bullets: [
          'Collapsible numeric keypad with built-in calculator arithmetic',
          'Pin favorite accounts with gentle low-balance & credit-limit alerts',
          'Custom categories with 2,000+ icons and SMS share-target parsing',
          'Free core features with zero subscriptions and one-tap JSON export',
        ],
      },
      aiVoice: {
        index: '02',
        kicker: 'ON-DEVICE 58M WASM AI',
        title: 'Speak naturally — nothing leaves your device',
        summary:
          'Runs a quantized 58M Small Language Model locally via WebAssembly (wllama) and OPFS cache. Zero cloud API costs and zero uploaded transcripts.',
        bullets: [
          'Fuzzy-matches your real accounts & categories from everyday phrases',
          'Semantic guardrails prevent expense/income flips, with instant rule fallback',
        ],
        badge: '100% Offline AI',
      },
      analyticsRetirement: {
        index: '03',
        kicker: 'INSIGHTS & MONTE CARLO',
        title: 'Understand today’s spend and tomorrow’s path',
        summary:
          'Move cleanly from a soothing budget wave and cash-flow calendar to comparison reports and historical block-resampling retirement simulations.',
        bullets: [
          'Category budget exclusions plus red/blue calendar billing & due dots',
          'Monte Carlo retirement engine with S&P 500, Taiwan IR0001 & 0050 history',
        ],
      },
      creditCard: {
        index: '04',
        kicker: 'REAL CREDIT CARDS & INSTALLMENTS',
        title: 'Credit card billing cycles and installments done right',
        summary:
          'Never double-count card repayments as living expenses again. Accurately tracks billed statements, live unbilled spend, deferrals, and limit release.',
        bullets: [
          'Dual-row view separating “Billed / Due” from “Unbilled Live Spending”',
          'One-tap “Defer to Next Cycle” to match delayed merchant settlements',
          'Full-limit upfront installments with automatic FIFO due-date repayment transfers',
        ],
      },
      sharedLedger: {
        index: '05',
        kicker: 'MULTI-LEDGER & GROUP SPLITTING',
        title: 'Personal, household, and trip budgets cleanly separated',
        summary:
          'Each ledger keeps independent categories and list columns. Collaborate via Per-Device Append-Only logs with optimistic locking — zero overwrites.',
        bullets: [
          'Progressive Google Drive sync where developer servers never touch your data',
          'Equal or custom group splitting with single-item or full clearance',
          'Color-coded receivable vs. payable arrows with one-tap contact statement export',
        ],
      },
    },
  },
  ecosystem: {
    eyebrow: '02 · THEMES & PLUGINS',
    titleLine1: 'Your ledger, ',
    titleAccent: 'shaped around your taste and habits.',
    subtitle:
      'While this website stays in serene light tones, the app supports quad-state appearance modes (System / Light / Dark / Custom) plus a sandboxed plugin store.',
    themesTitle: 'Six Official Themes (Click to Preview Live)',
    themesSubtitle:
      'Powered by CSS variables and custom SVG icons with automatic mobile status-bar sync. Pick any theme below to preview it inside the phone.',
    themeModesNote: 'Import community single-file JSON themes with custom palettes and sanitized SVG icons — no coding needed.',
    themeDevLinkText: 'Theme Developer Guide',
    livePreviewHint: 'Click any theme on the left to preview all six official looks in real time.',
    pluginsTitle: 'Sandboxed Plugins on Demand',
    pluginsSubtitle:
      'Keep your daily workspace uncluttered and fast. Enable specialized tools only when you need them — filter below by declared sandbox permission.',
    pluginsSecurityNote: 'Zero code runs before consent — every plugin declares granular permissions up front inside a sandbox.',
    pluginDevLinkText: 'Plugin Developer Guide',
    pluginFilters: [
      { key: 'all', label: 'All Plugins (8)' },
      { key: 'data:write', label: 'data:write' },
      { key: 'data:read', label: 'data:read' },
      { key: 'storage', label: 'storage' },
      { key: 'camera', label: 'camera' },
      { key: 'network', label: 'network' },
    ],
    plugins: [
      {
        name: 'E-Invoice Scanner',
        description: 'Offline QR code scanner for Taiwan electronic invoices with auto-amount fill and prize checking.',
        tag: 'Utility',
        permissions: ['camera', 'storage', 'data:write', 'network'],
      },
      {
        name: 'Bill Splitter',
        description: 'Dining and travel expense splitter with custom shares, remaining balance math, and ledger sync.',
        tag: 'Groups',
        permissions: ['data:read', 'data:write'],
      },
      {
        name: 'Desktop Pet',
        description: '8 interactive companions with a cozy pet house, bond levels, and playful reactions whenever you log.',
        tag: 'Fun',
        permissions: ['storage'],
      },
      {
        name: 'Analytics Pro',
        description: 'Extended spending heatmaps and cash-flow visualizations for deeper financial insights.',
        tag: 'Insights',
        permissions: ['data:read'],
      },
      {
        name: 'Currency Helper',
        description: 'Live multi-currency conversion badges right on the entry screen for effortless travel tracking.',
        tag: 'Travel',
        permissions: ['network'],
      },
      {
        name: 'Budget Guard',
        description: 'Set per-transaction thresholds to add a calm pause before impulse purchases.',
        tag: 'Mindful',
        permissions: ['storage', 'data:read', 'data:write'],
      },
      {
        name: 'Shopping List',
        description: 'Keep a home-screen checklist and convert purchased items directly into expense records.',
        tag: 'Daily',
        permissions: ['storage', 'data:write'],
      },
      {
        name: 'Achievements',
        description: 'Unlock milestones and badges that turn consistent daily tracking into an effortless habit.',
        tag: 'Habits',
        permissions: ['storage', 'data:read'],
      },
    ],
  },
  selfHost: {
    eyebrow: '03 · OPEN SOURCE & SELF-HOSTED',
    titleLine1: 'Want to own your sync? ',
    titleAccent: 'Your NAS can host your private cloud.',
    subtitle:
      'Use personal Google Drive with zero setup, or run our single-container Docker image powered by Node.js native SQLite (WAL). Toggle options below to generate a ready-to-run config.',
    cards: [
      {
        title: 'Progressive Google Drive Scopes',
        description: 'Personal backup requests only hidden drive.appdata; drive.file is requested strictly when joining or creating shared ledgers.',
      },
      {
        title: 'All-in-One Container · Native SQLite',
        description: 'Serves both the PWA frontend and sync API on one port — zero external database or CORS friction on any NAS or small VPS.',
      },
      {
        title: 'Hardened & Clock-Drift Proof',
        description: 'Per-Device Append-Only logs prevent phantom resurrections, paired with scrypt PIN hashing, rate limiting, and noindex headers.',
      },
    ],
    configurator: {
      title: 'Deployment Configurator',
      modeCompose: 'Docker Compose',
      modeCli: 'Docker CLI',
      optDisableGoogleTitle: 'Pure Self-Host Mode (DISABLE_GOOGLE_OAUTH=1)',
      optDisableGoogleSub: 'Disable Google OAuth and use local SQLite + PIN sync exclusively',
      optNoIndexTitle: 'Block Search Engines (NO_INDEX=1)',
      optNoIndexSub: 'Inject X-Robots-Tag: noindex, nofollow and restrictive robots.txt',
      optTrustProxyTitle: 'Trust Reverse Proxy (TRUST_PROXY=1)',
      optTrustProxySub: 'Enable real-IP rate limiting behind Nginx, Caddy, or Cloudflare Tunnel',
      optAccessCodeTitle: 'Frontend Access Gate (ACCESS_CODE)',
      optAccessCodeSub: 'Require an extra access code before loading your self-hosted web UI',
      tokenLabel: 'Initial Admin PIN Token (SELF_HOST_ADMIN_TOKEN)',
      portLabel: 'Host Port',
      accessCodeLabel: 'Access Gate Passcode (optional)',
      generateTokenBtn: 'Generate 32-byte Token',
      generatedNotice: 'Generated a 64-char crypto-random token locally in your browser',
    },
    codeBadge: 'PRODUCTION READY · adt109119/jijun:latest',
    codeSubtitle: 'Run completely private on your own hardware with zero third-party dependencies.',
    copyButton: 'Copy Config',
    copiedButton: 'Copied',
    githubButton: 'View Source on GitHub (MIT)',
    dockerHubButton: 'Docker Hub Image',
    guideButton: 'Read Self-Host Guide',
  },
  comparison: {
    eyebrow: '04 · WHY EASY ACCOUNTING',
    titleLine1: 'How Easy Accounting compares — ',
    titleAccent: 'principles side by side.',
    subtitle: 'A transparent look at how our local-first, open-source philosophy differs from typical commercial budget apps.',
    colDimension: 'Dimension',
    colTypical: 'Typical Commercial Budget App',
    colOurs: 'Easy Accounting',
    footnote: 'Note: General comparison against common freemium personal finance applications.',
    rows: [
      {
        dimension: 'Pricing & Paywalls',
        typicalApp: 'Multi-accounts, cloud sync, recurring rules, or themes often locked behind monthly subscriptions',
        easyAccounting: 'All core features, multi-accounts, installments, sync, and plugins are permanently free',
      },
      {
        dimension: 'Data Ownership & Privacy',
        typicalApp: 'Requires account registration; spending history stored on vendor-controlled servers',
        easyAccounting: 'No sign-up needed; data stored locally in IndexedDB — developers never see your ledger',
      },
      {
        dimension: 'Offline & AI Input',
        typicalApp: 'AI voice logging uploads your transcripts to cloud APIs and often meters usage',
        easyAccounting: '100% offline-capable; 58M WASM AI model runs entirely on your device with zero uploads',
      },
      {
        dimension: 'Cross-Device & Shared Sync',
        typicalApp: 'Locked into a single vendor cloud; service shutdown risks sync loss',
        easyAccounting: 'Choose your own Google Drive or self-host via Docker, with conflict-free shared ledgers',
      },
      {
        dimension: 'Customization & Plugins',
        typicalApp: 'Fixed UI or paid theme packs; limited extensibility',
        easyAccounting: '6+ official themes, JSON theme imports, and sandboxed on-demand plugins',
      },
      {
        dimension: 'Transparency & Portability',
        typicalApp: 'Closed source; exports are sometimes restricted or proprietary',
        easyAccounting: 'MIT open-source codebase; one-tap full JSON backup/restore and safe CSV export anytime',
      },
    ],
  },
  faq: {
    eyebrow: '05 · FAQ',
    titleLine1: 'Before you begin, ',
    titleAccent: 'good things to know.',
    subtitle: 'Clear answers about pricing, ads, Android vs. PWA differences, offline AI privacy, and self-hosting.',
    items: [
      {
        question: 'Are all core features really free? How is development sustained?',
        answer:
          'Yes — every core accounting feature, multi-account setup, credit card installment engine, retirement simulation, sync, theme, and plugin is free with no subscription paywall. The hosted Web PWA and Google Play app are supported by non-intrusive ads (Google AdSense / AdMob) and optional developer sponsorships. Prefer an ad-free screen? Watch a single optional rewarded ad in Settings to unlock 7 full days completely ad-free. If you self-host via Docker, you have full control over your private deployment.',
      },
      {
        question: 'What is the difference between the Google Play Android App and the Web App (PWA)?',
        answer:
          'Both share the exact same core architecture and 100% compatible data format. The Web PWA runs anywhere (iOS, Android, Windows, macOS) straight from your browser. The native Android app adds 4 home-screen widgets (e-invoice barcode, daily balance & budget, quick category shortcuts, and calendar cash flow), reliable native local reminders, and tighter OS integration. You can switch or sync between them anytime via Google Drive, Docker self-hosting, or JSON backup.',
      },
      {
        question: 'Does the AI voice assistant truly work offline? Is my speech uploaded anywhere?',
        answer:
          'Yes, it runs 100% offline. Once enabled in Settings → Lab, a compact quantized 58M language model is cached locally on your device (OPFS) and executed via WebAssembly (wllama). Your expense phrasing is never sent to external AI servers. If the model hasn’t been downloaded yet, a built-in deterministic offline parser handles your entries smoothly.',
      },
      {
        question: 'Where is my data stored? What happens if I switch phones?',
        answer:
          'By default, the Web App keeps records strictly inside your browser’s local IndexedDB, while the native Android app (since v2.1.9.7) uses native SQLite storage — the developer cannot access your data. To safeguard against losing your phone or clearing browser data, enable optional Google Drive backup (stored in your private hidden appDataFolder), connect to your own Docker sync server, or export a standard JSON backup anytime.',
      },
      {
        question: 'Can Web App (IndexedDB) data disappear when my phone is nearly full? How do I prevent it?',
        answer:
          'Yes, there is a small risk on browsers. The Web App stores records in IndexedDB; when device storage is nearly full, most browsers (Chrome, Edge, Brave, Safari) automatically evict non-persistent website storage—including IndexedDB—to free space. In addition, iOS Safari may purge script-writable data for un-installed websites unused for ~7 days. Easy Accounting automatically calls navigator.storage.persist() on startup to request persistent storage, and the native Android app switched to SQLite to avoid WebView cache eviction. For complete peace of mind: 1) Install the Web App to your home screen as a PWA (significantly improves durability on iOS and Android); 2) Keep some free space available on your device; 3) Turn on Google Drive or Docker self-hosted auto-backup/sync, or export periodic JSON snapshots; 4) Avoid daily logging in Incognito/Private mode. Android users can also choose the Google Play native app for SQLite durability.',
      },
      {
        question: 'Will automatic credit card repayments double-count my monthly expenses?',
        answer:
          'No. Card purchases are recorded as living expenses when you spend and reserve your available credit limit. When your due-date repayment runs (automatically or manually), it is booked as a debt repayment / transfer that deducts your bank account and clears your statement without inflating living expenses.',
      },
      {
        question: 'How do I export or permanently delete all of my data?',
        answer:
          'You can export a complete standard JSON archive in one tap from Settings. To delete everything: clear local app/browser storage (or uninstall the Android app), and if you enabled Google Drive sync, revoke Easy Accounting in your Google Account Security settings and remove its hidden app data in Google Drive. Full instructions are always available on our Privacy Policy page.',
      },
      {
        question: 'What hardware do I need to self-host the Docker sync server?',
        answer:
          'Very little. The official Docker image (adt109119/jijun:latest) bundles the PWA frontend and a Node.js native SQLite (WAL) sync backend into a single lightweight container with no separate database server needed. Any home NAS (Synology/QNAP), small VPS, or Raspberry Pi behind HTTPS (Nginx, Caddy, or Cloudflare Tunnel) runs it effortlessly.',
      },
    ],
  },
  bottomCta: {
    eyebrow: 'START SIMPLY',
    titleLine1: 'Starting today, ',
    titleAccent: 'give every expense a calm home.',
    subtitle: 'No account creation and no credit card needed. Try the full Web App right now or stay ready for the native Google Play Android release.',
    androidTip: 'Any records you create on the Web App can move into the Android app in seconds via Google Drive or JSON import.',
  },
  footer: {
    tagline: 'Calm, offline-first, subscription-free personal and shared finance tracking.',
    colProduct: 'Product',
    colOpenSource: 'Open Source & Community',
    colLegal: 'Legal & Support',
    webAppLink: 'Launch Web App (PWA)',
    playStoreLink: 'Google Play Store',
    githubRepo: 'GitHub Repository',
    githubIssues: 'Issues & Feedback',
    dockerHub: 'Docker Hub Image',
    selfHostDocs: 'Self-Hosting Guide',
    buyMeACoffee: 'Support via Buy me a Coffee',
    privacyPolicy: 'Privacy Policy',
    licenseTerms: 'License & Attributions',
    roadmapLink: 'Product Roadmap',
    docsLink: 'Documentation (Docs)',
    contactEmailLabel: 'Developer Email',
    copyrightPrefix: 'Copyright',
    mitNotice: 'Source code licensed under MIT; app icons and brand graphics copyright retained by the author.',
    backToTop: 'Back to top ↑',
  },
  roadmapPage: {
    backHome: 'Back to Home',
    badge: 'PRODUCT ROADMAP & EVOLUTION',
    titleLine1: 'Step by step, shaping ',
    titleAccent: 'calmer finance.',
    subtitle:
      'See what we are actively shipping right now, what is planned next, and how Easy Accounting has evolved through real releases — always guided by privacy, offline reliability, and zero subscription walls.',
    filters: [
      { key: 'all', label: 'All Phases' },
      { key: 'now', label: 'In Progress' },
      { key: 'next', label: 'Planned' },
      { key: 'shipped', label: 'Shipped' },
    ],
    statusLabels: {
      now: 'In Progress',
      next: 'Planned',
      shipped: 'Shipped',
    },
    milestones: [
      {
        id: 'play-store-launch',
        status: 'now',
        phaseLabel: 'NOW · ACTIVE FOCUS',
        timeframe: '2027 Q1 – In Progress',
        title: 'Official Google Play Android Store Release',
        summary:
          'Completed native SQLite persistent storage and all 5 Android home-screen widgets (including the new calculator quick-entry widget, e-invoice carrier barcode, daily balance & budget, quick shortcuts, and theme-synced calendar cash flow); finalizing Google Play Data Safety and ad-privacy compliance review.',
        highlights: [
          'Dedicated bilingual Privacy Policy, in-app data clearing/deletion guide, and least-privilege review',
          'Shipped Android native SQLite storage migration, splash screen polish, and Google Sign-In fix',
          '100% seamless data parity between Web PWA and Google Play Android builds',
        ],
        tags: ['Android', 'Google Play', '5 Widgets', 'SQLite'],
      },
      {
        id: 'on-device-ai-refinement',
        status: 'now',
        phaseLabel: 'NOW · ITERATING',
        timeframe: 'Ongoing',
        title: 'On-Device Offline AI Protocol v2.1 & Receipt Recognition',
        summary:
          'Advancing Protocol v2.1 multi-tool / multi-action schemas, receipt recognition, and graceful feature-flag fallbacks alongside our v5 custom LLM data pipeline and quantized 58M WASM model (wllama).',
        highlights: [
          'Expanded multi-action parsing, receipt scanning, and deterministic rule fallback coverage',
          'Smoother OPFS local model cache management and version check updates',
        ],
        tags: ['On-Device AI', 'WASM', 'Protocol v2.1'],
      },
      {
        id: 'i18n-in-app',
        status: 'next',
        phaseLabel: 'NEXT · PLANNED',
        timeframe: 'Next Phase',
        title: 'In-App Multi-Language Interface (i18n)',
        summary:
          'Modularizing the app UI copy to support seamless switching between Traditional Chinese and English inside the app itself, welcoming international users.',
        highlights: [
          'Localized system categories, analytics views, settings, and onboarding tours',
          'Automatic system-locale detection paired with manual language override',
        ],
        tags: ['i18n', 'English UI', 'Global'],
      },
      {
        id: 'more-charts-insights',
        status: 'next',
        phaseLabel: 'NEXT · PLANNED',
        timeframe: 'Planned',
        title: 'Additional Chart Types & Long-Term Wealth Views',
        summary:
          'Building on donut breakdowns, budget wave gauges, cash-flow calendars, and Monte Carlo simulations with richer net-worth and trend charts.',
        highlights: [
          'Multi-period net-worth trajectory and savings rate trend curves',
          'Expanded retirement scenario comparisons and flexible report filters',
        ],
        tags: ['Analytics', 'Charts', 'Retirement'],
      },
      {
        id: 'ecosystem-selfhost-polish',
        status: 'next',
        phaseLabel: 'NEXT · ECOSYSTEM',
        timeframe: 'Long-Term',
        title: 'Expanded Theme / Plugin Ecosystem & Self-Host Tooling',
        summary:
          'Growing sandboxed plugin APIs and starter templates while continuing to polish the Docker self-hosted admin console and backup workflow.',
        highlights: [
          'More starter templates and docs for community-authored themes & plugins',
          'Enhanced self-hosted diagnostics, hot backups, and multi-device sync tuning',
        ],
        tags: ['Plugins', 'Themes', 'Docker Self-Host'],
      },
      {
        id: 'v2-1-10',
        status: 'shipped',
        phaseLabel: 'SHIPPED · v2.1.9.7 – v2.1.10.2',
        timeframe: '2026.12',
        title: 'Android Calculator Widget, Native SQLite & Sync Isolation',
        summary:
          'Released the new Android desktop calculator quick-entry widget, upgraded theme-synced calendar widget across all 5 widgets, native SQLite persistent storage, full data-wiping controls, and strict shared-ledger sync isolation.',
        highlights: [
          'Log expenses directly from the home screen with arithmetic expressions, date switching, and category shortcuts',
          'Added ledger clear, factory reset, and cloud backup deletion in Settings; backups now preserve preferences and avatars',
          'Added CLI-only self-host admin mode, cross-origin sync fixes, UI/stats refinements, and major pet plugin update',
        ],
        tags: ['v2.1.10.2', 'SQLite', '5 Widgets', 'Privacy'],
      },
      {
        id: 'v2-1-9',
        status: 'shipped',
        phaseLabel: 'SHIPPED · v2.1.9.0 – v2.1.9.6',
        timeframe: '2026.11 – 2026.12',
        title: 'Docker Self-Hosted Sync, Historical Retirement Sim & Hardening',
        summary:
          'Launched the official all-in-one Docker image (Node.js native SQLite WAL), historical block-resampling Monte Carlo retirement engine (S&P 500, IR0001, 0050), and redesigned Settings.',
        highlights: [
          'Per-Device Append-Only sync logs with 5-part dedup keys for cross-user self-hosted ledgers',
          '2,829+ unit tests, strict XSS/SVG whitelisting, and 5-second slow-network cache startup',
          'Clear receivable/payable direction badges and floating-point precision convergence',
        ],
        tags: ['v2.1.9.6', 'Docker SQLite', 'Monte Carlo'],
      },
      {
        id: 'v2-1-8',
        status: 'shipped',
        phaseLabel: 'SHIPPED · v2.1.8.x',
        timeframe: '2026.10',
        title: 'Real Credit Card Cycles, Auto-Pay & On-Device 58M AI',
        summary:
          'Deeply re-engineered credit card billing & installments alongside local 58M WASM voice accounting and calendar billing/due dot indicators.',
        highlights: [
          'Separated Billed/Due vs. Unbilled Live Spending with one-tap next-cycle deferral',
          'Due-date automatic repayment transfers and FIFO clearance without double-counting spend',
          'Gross-principle category filtering and anchor-day clamping for month-end recurring rules',
        ],
        tags: ['v2.1.8', 'Credit Cards', '58M AI'],
      },
      {
        id: 'v2-1-0-7',
        status: 'shipped',
        phaseLabel: 'SHIPPED · v2.1.0 – v2.1.7',
        timeframe: '2025 – 2026.09',
        title: 'Conflict-Free Shared Ledgers, Theme Store & Sandboxed Plugins',
        summary:
          'Evolved from a solo PWA tracker into a customizable personal & household platform with multi-accounts, group splitting, and extensibility.',
        highlights: [
          'Progressive Google Drive OAuth scopes and Per-Device conflict-free shared ledgers',
          'Quad-state appearance modes (System/Light/Dark/Custom) and 6 official themes',
          '10 sandboxed plugins (E-Invoice Scanner, Bill Splitter, Desktop Pet) & interactive onboarding',
        ],
        tags: ['Shared Ledger', 'Themes', 'Plugins'],
      },
      {
        id: 'v2-0-0',
        status: 'shipped',
        phaseLabel: 'SHIPPED · v2.0.0',
        timeframe: '2024.07',
        title: 'Easy Accounting 2.0 Modern Offline-First PWA Rebuild',
        summary:
          'Rebuilt from scratch with modular ES6, Tailwind CSS, and IndexedDB — establishing local-first privacy and reliable Service Worker updates.',
        highlights: [
          'Automatic migration from localStorage to IndexedDB with full JSON backup/restore',
          'Introduced our signature Wabi-sabi aesthetic, budget wave gauge, and calculator keypad',
        ],
        tags: ['v2.0.0', 'PWA', 'IndexedDB'],
      },
    ],
    feedbackEyebrow: 'OPEN FEEDBACK',
    feedbackTitle: 'Have a feature idea or improvement in mind?',
    feedbackDesc:
      'Easy Accounting is open source, and many core capabilities — from next-cycle card deferral to Docker self-hosting — grew straight out of real user feedback. Share ideas on GitHub Issues or follow full release notes anytime.',
    feedbackIssueBtn: 'Propose an Idea on GitHub',
    feedbackReleasesBtn: 'View All Releases',
  },
  privacyPage: {
    backHome: 'Back to Home',
    badge: 'GOOGLE PLAY & WEB PRIVACY NOTICE',
    title: 'Privacy Policy',
    lastUpdated: 'Last updated: December 2026',
    intro:
      'Thank you for using Easy Accounting (covering the Web PWA, Android application, and official self-hosted package, collectively “the App”). We design the App around local-first storage and least-privilege permissions. This policy explains clearly how your data is handled.',
    sections: [
      {
        heading: '1. Local-First Data Storage',
        paragraphs: [
          'All accounting records, account balances, budgets, custom categories, and ledgers are stored directly on your personal device (browser IndexedDB or Android app private storage) by default.',
          'No developer account registration is required. Neither the developer nor any third-party server collects, views, or harvests your personal financial records.',
        ],
      },
      {
        heading: '2. On-Device Offline AI Assistant',
        paragraphs: [
          'If you opt into the experimental offline AI voice assistant, the App downloads compact open-source language model weights into local device storage (OPFS).',
          'All natural-language parsing executes 100% locally via WebAssembly on your device. Your spoken or typed expense phrases are never transmitted to the developer or external AI servers.',
        ],
      },
      {
        heading: '3. Cloud Backup & Shared Ledgers (Progressive Google Drive Scopes)',
        paragraphs: [
          'Cloud sync is strictly optional. When enabled, the App authenticates via Google Identity Services and requests only the minimum Google Drive scope required:',
        ],
        bullets: [
          'Personal backup & cross-device sync (drive.appdata): Accesses only a hidden application-specific folder in your personal Google Drive and cannot read your other Drive files.',
          'Multi-user shared ledgers (drive.file): Requested only when you explicitly create or join a shared ledger, strictly limited to files created or opened by this App.',
          'Sync payloads transfer directly between your device and your own Google Drive; the developer does not proxy, store, or access your financial backups.',
        ],
      },
      {
        heading: '4. Docker Self-Hosted Sync Server',
        paragraphs: [
          'If you connect the App to your own self-hosted Docker sync server, all synced ledgers, accounts, and backups reside exclusively on infrastructure you control.',
        ],
      },
      {
        heading: '5. Device Permissions & Optional Plugins',
        paragraphs: ['Permissions are requested solely when you activate the corresponding optional feature:'],
        bullets: [
          'Camera: Used exclusively by the optional E-Invoice Scanner plugin to decode QR codes locally on your device. Camera frames are never uploaded or saved.',
          'Notifications: Used solely to deliver local daily accounting reminders when enabled by you.',
          'Internet Access: Used for optional Google Drive or self-hosted sync, version update checks, downloading optional AI models / themes / plugins, and loading advertisements.',
        ],
      },
      {
        heading: '6. Advertising & Third-Party Services',
        paragraphs: [
          'To sustain ongoing development while keeping core features free, the official Web PWA and Google Play Android release display advertisements served by Google AdSense and Google AdMob (including optional rewarded ads that grant 7 days ad-free).',
          'Google and its ad partners may collect anonymized device identifiers, IP addresses, or cookies to serve personalized or non-personalized ads. You can manage ad preferences in your device or Google Account settings. See Google’s Privacy Policy at https://policies.google.com/privacy.',
        ],
      },
      {
        heading: '7. Data Export & Complete Data Deletion',
        paragraphs: ['You retain full ownership of your records and may export or delete them permanently at any time:'],
        bullets: [
          'Delete local data (Android App): Open Android Settings → Apps → Easy Accounting → Storage & cache → Clear storage, or uninstall the app.',
          'Delete local data (Web PWA): Clear site storage (IndexedDB and cache) for jijun.the-walking-fish.com in your browser settings.',
          'Delete Google Drive data & revoke access: Open your Google Account → Security → Third-party connections, remove Easy Accounting, and delete its hidden app data under Google Drive Settings → Manage Apps (and remove any shared ledger files you own).',
          'Delete self-hosted data: Contact your server administrator to remove your account via the Admin CLI or delete the mounted SQLite volume.',
        ],
      },
      {
        heading: '8. Policy Updates',
        paragraphs: [
          'We may update this Privacy Policy as features evolve or legal requirements change. Revisions take effect upon posting with an updated revision date on this page.',
        ],
      },
    ],
    contactHeading: '9. Contact & Support',
    contactIntro:
      'If you have questions regarding this Privacy Policy, data safety, or data deletion, please reach out through our official channels:',
    contactEmailPrefix: 'Developer Email: ',
    contactGithubPrefix: 'GitHub Issues & Support: ',
  },
  licensePage: {
    backHome: 'Back to Home',
    badge: 'OPEN SOURCE & COPYRIGHT',
    title: 'License & Open Source Notices',
    subtitle:
      'Easy Accounting source code is released under the MIT License while retaining copyright over original brand icons and graphics. We gratefully acknowledge the open-source projects powering it.',
    projectLabel: 'Project: Easy Accounting (輕鬆記帳)',
    copyrightLine: 'Copyright © 2023–2026 ADT109119 (The walking fish)',
    mitHeading: 'Source Code License (MIT License)',
    mitIntro: 'The source code of this software is licensed under the MIT License:',
    assetsHeading: 'Visual Assets Copyright Exception',
    assetsBody: [
      'The MIT License applies exclusively to the source code of this software. All visual assets — specifically including the app icons, brand logo, and original graphics in the assets/icon directories — are NOT covered by the MIT License.',
      'Copyright for these visual assets and icon designs is strictly retained by the author. They may not be copied, modified, distributed, or reused without explicit written permission.',
    ],
    thirdPartyHeading: 'Third-Party Open Source Libraries',
    thirdPartyIntro: 'Easy Accounting builds upon and thanks the following open-source libraries and services:',
    libraries: [
      { name: 'wllama', license: 'MIT License', copyright: 'Copyright (c) 2024 wllama contributors / Ngoc Binh', url: 'https://github.com/nglieu/wllama' },
      { name: 'Tailwind CSS', license: 'MIT License', copyright: 'Copyright (c) Tailwind Labs, Inc.', url: 'https://github.com/tailwindlabs/tailwindcss/blob/master/LICENSE' },
      { name: 'Chart.js', license: 'MIT License', copyright: 'Copyright (c) 2014–2022 Chart.js Contributors', url: 'https://github.com/chartjs/Chart.js/blob/master/LICENSE.md' },
      { name: 'Font Awesome Free', license: 'Icons: CC BY 4.0 / Fonts: SIL OFL 1.1 / Code: MIT', copyright: 'Copyright (c) Fonticons, Inc.', url: 'https://fontawesome.com/license/free' },
      { name: 'date-fns & chartjs-adapter-date-fns', license: 'MIT License', copyright: 'Copyright (c) Sasha Koss, Lesha Koss & Contributors', url: 'https://github.com/date-fns/date-fns/blob/master/LICENSE.md' },
      { name: 'idb', license: 'ISC License', copyright: 'Copyright (c) 2016 Jake Archibald', url: 'https://github.com/jakearchibald/idb/blob/main/LICENSE' },
      { name: 'Capacitor & Plugins', license: 'MIT License', copyright: 'Copyright (c) 2017–present Drifty Co.', url: 'https://github.com/ionic-team/capacitor/blob/master/LICENSE' },
      { name: '@capgo/capacitor-social-login', license: 'MIT License', copyright: 'Copyright (c) Capgo Contributors', url: 'https://github.com/Cap-go/capacitor-social-login' },
      { name: 'SortableJS', license: 'MIT License', copyright: 'Copyright (c) 2013–2024 Lebedev Konstantin', url: 'https://github.com/SortableJS/Sortable/blob/master/LICENSE' },
      { name: 'QRCode.js', license: 'MIT License', copyright: 'Copyright (c) 2012 sangminshim', url: 'https://github.com/davidshimjs/qrcodejs/blob/master/LICENSE' },
      { name: 'html5-qrcode', license: 'Apache License 2.0', copyright: 'Copyright (c) Minhaz', url: 'https://github.com/scanapp-org/html5-qrcode/blob/master/LICENSE' },
      { name: 'Google Identity Services API', license: 'Google APIs Terms of Service', copyright: 'Google LLC', url: 'https://developers.google.com/terms' },
    ],
  },
  placeholder: {
    previewBadge: 'UI Preview · Ready for Real Screenshot',
    dropHintPrefix: 'Filename',
    sizeLabel: 'Recommended',
  },
};
