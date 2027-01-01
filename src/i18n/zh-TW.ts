import type { SiteDictionary } from './types';

export const zhTW: SiteDictionary = {
  locale: 'zh-TW',
  htmlLang: 'zh-Hant-TW',
  brandName: '輕鬆記帳',
  seo: {
    homeTitle: '輕鬆記帳 — 免費、離線、無月費訂閱的現代記帳 App 與 PWA',
    homeDescription:
      '資料留在自己裝置的現代化記帳工具。支援端側 AI 離線語音記帳、信用卡即時／已出帳分離與真實分期、退休蒙地卡羅模擬、Android 桌面載具 Widget、Google Drive 共用帳本與 Docker 純自架同步。核心功能永久免費、無月費訂閱。',
    roadmapTitle: '產品路線圖（Roadmap）— 輕鬆記帳',
    roadmapDescription:
      '查看「輕鬆記帳」從 v2.0 至 v2.1.10.2 的真實演進軌跡、Google Play 上架與端側 AI Protocol v2.1 進行中項目，以及多語言與更多分析圖表等未來規劃。',
    privacyTitle: '隱私權政策 — 輕鬆記帳',
    privacyDescription:
      '了解「輕鬆記帳」如何以本機優先架構保護您的財務隱私，包含端側離線 AI、Google Drive 漸進授權、Docker 自架同步、裝置權限用途與完整資料刪除指引。',
    licenseTitle: '授權條款與開源聲明 — 輕鬆記帳',
    licenseDescription:
      '查看「輕鬆記帳」MIT 原始碼授權條款、圖示與視覺資產版權保留聲明，以及所使用的第三方開源函式庫清單。',
  },
  nav: {
    features: '核心功能',
    ecosystem: '主題與外掛',
    selfHost: '開源自架',
    compare: '功能對比',
    faq: '常見問題',
    roadmap: '路線圖',
    docs: '文件',
    githubLabel: 'GitHub 開源原始碼',
    openWebApp: '開啟網頁版',
    switchLocaleLabel: 'English',
    switchLocaleShort: 'EN',
    menuToggle: '切換導覽選單',
  },
  cta: {
    webAppPrimary: '立即使用網頁版 (PWA)',
    webAppHint: '免安裝、免註冊，點開瀏覽器就能開始記帳',
    playStoreComingSoon: 'Google Play 即將上架',
    playStoreComingSoonSub: '即將上架於',
    playStoreBeta: '加入 Android 搶先體驗',
    playStoreBetaSub: '搶先體驗於',
    playStoreLive: '前往 Google Play 下載',
    playStoreLiveSub: '立即下載於',
    playStoreNotice:
      'Android 版正在 Google Play 上架準備中；你現在就可以先用網頁版（PWA）記帳，日後透過 Google Drive 或 JSON 備份無痛銜接。',
  },
  hero: {
    versionLabel: '穩定版',
    eyebrow: '把選擇權與財務主權交還給你',
    headlineLine1: '讓日常記帳回歸平靜，',
    headlineLine2Prefix: '免費、離線，',
    headlineLine2Accent: '資料完全屬於你',
    headlineLine2Suffix: '。',
    subheadline:
      '打開就能記帳的現代化記帳工具。從三餐隨手記、信用卡即時出帳與真實分期，到端側離線 AI 語音記帳、退休資產推演與多人共用帳本——所有核心功能永久免費，不設月費訂閱牆。',
    promises: ['免註冊即開即記', '資料優先存在本機', '核心功能永久免費'],
    slotCaption: '支援 Android 原生 App 與跨裝置 PWA 網頁版，資料格式 100% 相容。',
    slides: [
      {
        slotId: 'heroHome',
        tabLabel: '01 首頁水位',
        topKicker: '本月總覽',
        topTitle: '液態預算水位 & 結餘',
        bottomKicker: '本機優先',
        bottomTitle: '斷網也能秒速記帳',
      },
      {
        slotId: 'androidWidgets',
        tabLabel: '02 桌面載具',
        topKicker: 'ANDROID 原生',
        topTitle: '發票載具條碼一秒出示',
        bottomKicker: '4 款小工具',
        bottomTitle: '免開 App 看預算與月曆',
      },
      {
        slotId: 'featureOffline',
        tabLabel: '03 計算機記帳',
        topKicker: '流暢輸入',
        topTitle: '內建加減乘除小鍵盤',
        bottomKicker: '防呆提醒',
        bottomTitle: '釘選帳戶與餘額警示',
      },
    ],
  },
  signalStrip: [
    { icon: 'open', title: 'MIT 開源透明', subtitle: '原始碼公開可檢視' },
    { icon: 'offline', title: '100% 離線可用', subtitle: '首屏零 CDN・斷網照記' },
    { icon: 'privacy', title: '本機資料主權', subtitle: '免註冊・不鎖死雲端' },
    { icon: 'free', title: '核心永久免費', subtitle: '無月費訂閱付費牆' },
  ],
  androidWidgets: {
    eyebrow: 'GOOGLE PLAY ANDROID 原生體驗',
    titleLine1: '免開 App，在手機桌面',
    titleAccent: '完成日常記帳與結帳。',
    description:
      '除了流暢的原生操作與離線記帳體驗，Android 版特別內建 4 款桌面小工具（Widget），把最常用的發票載具條碼、預算進度與月曆金流直接放到主畫面。',
    widgets: [
      {
        icon: 'barcode',
        title: '發票載具條碼',
        description: '主畫面直接顯示個人手機條碼，超商與賣場結帳一秒出示，不必再翻找其他 App。',
      },
      {
        icon: 'wallet',
        title: '今日收支與本月預算',
        description: '即時掌握今日支出、本月結餘與剩餘預算水位，點一下即可快速補記一筆。',
      },
      {
        icon: 'bolt',
        title: '快速分類記帳',
        description: '從桌面直接點選常用支出分類進入記帳頁，少掉層層切換，消費完隨手記完。',
      },
      {
        icon: 'calendar',
        title: '桌面月曆金流',
        description: '不用打開 App 就能在主畫面一眼總覽當月每日花費分佈，消費節奏更清楚。',
      },
    ],
    pwaNote: '使用 iOS 或電腦的用戶，也可以透過瀏覽器將網頁版安裝為 PWA，搭配 Windows 桌面小工具與銀行簡訊分享記帳功能。',
  },
  coreFeatures: {
    eyebrow: '01 · CORE CAPABILITIES',
    titleLine1: '記帳不該很複雜，',
    titleAccent: '看懂生活就剛剛好。',
    subtitle: '以日系留白保持操作輕盈，同時在底層把日常記帳最容易踩坑的信用卡、AI 隱私、分帳與退休試算都穩妥處理好。',
    cards: {
      offlineKeypad: {
        index: '01',
        kicker: 'OFFLINE-FIRST & QUICK ENTRY',
        title: '記一筆，三秒順手完成',
        summary:
          '資料預設存在本機 IndexedDB，首屏零第三方 CDN。無論在地下室、飛機上或出國漫遊，點開就能流暢輸入每一筆花費。',
        bullets: [
          '可摺疊計算機小鍵盤，輸入金額直接加減乘除',
          '常用帳戶釘選置頂，餘額不足／超額即時溫和提醒',
          '自訂分類支援 2,000+ 圖示與銀行簡訊分享自動帶金額',
          '所有核心功能免費無訂閱牆，資料隨時完整匯出',
        ],
      },
      aiVoice: {
        index: '02',
        kicker: 'ON-DEVICE 58M WASM AI',
        title: '說一句就填好，對話不離機',
        summary:
          '端側 58M 輕量語言模型透過 WebAssembly（wllama）直接跑在裝置本地，免連網就能解析口語記帳，零 API 費用、零雲端上傳。',
        bullets: [
          '自動辨識金額、生活別名分類與現有信用卡／銀行帳戶',
          '內建語意守門防誤判收入，未下載模型前無縫降級規則引擎',
        ],
        badge: '100% 離線解析',
      },
      analyticsRetirement: {
        index: '03',
        kicker: 'INSIGHTS & MONTE CARLO',
        title: '看清當下花費，也預見未來',
        summary:
          '從液態預算水位、月曆繳款日標記，到跨月比較報表與歷史區塊重演退休模擬，幫你用平靜數據做長線規劃。',
        bullets: [
          '預算水位支援特定分類排除，月曆以紅／藍圓點標示繳款與出帳日',
          '退休蒙地卡羅推演支援台股 IR0001、0050（含息）與 S&P 500 歷史重演',
        ],
      },
      creditCard: {
        index: '04',
        kicker: 'REAL CREDIT CARDS & INSTALLMENTS',
        title: '真正懂台灣信用卡的出帳與真實分期',
        summary:
          '徹底告別「刷卡記一次、繳卡費又算一次支出」的混亂。從未出帳即時消費、商家延遲請款到真實額度分期攤提一次到位。',
        bullets: [
          '雙列清晰分離「準備繳納（已出帳）」與「即時消費（未出帳）」',
          '商家延遲請款支援一鍵「遞延至下一期」，帳單與銀行完全對齊',
          '真實分期當下全額佔額，每月自動轉帳平帳並以 FIFO 沖銷不重複計支出',
        ],
      },
      sharedLedger: {
        index: '05',
        kicker: 'MULTI-LEDGER & GROUP SPLITTING',
        title: '個人、家用與旅伴分帳各自清晰',
        summary:
          '每個帳本擁有獨立分類與明細欄位；多人共用帳本採用 Per-Device 獨立日誌與樂觀鎖，並行記帳絕不互相覆蓋。',
        bullets: [
          'Google Drive 共用帳本採漸進式授權，開發者伺服器不經手資料',
          '群組與旅遊分帳支援非平分比例、單筆還款或一鍵清帳',
          '明細以顏色箭頭區分「待收／已收」與「待還／已還」，一鍵匯出欠款清單',
        ],
      },
    },
  },
  ecosystem: {
    eyebrow: '02 · THEMES & PLUGINS',
    titleLine1: '你的記帳本，',
    titleAccent: '由你定義風格與能力。',
    subtitle:
      '官網保持純亮色日系侘寂質感，而 App 內建完整的四態外觀系統（跟隨系統／淺色／深色／自訂主題）與沙箱外掛商店，隨心切換配色與加裝工具。',
    themesTitle: '六大官方外觀主題（點擊右側即時換膚）',
    themesSubtitle:
      '透過 CSS 變數與自訂 SVG 驅動，並自動同步手機狀態列配色。點選下方任一主題，即可於右側大手機即時預覽風格。',
    themeModesNote: '也支援匯入社群單一 JSON 主題檔，免寫程式打造專屬配色與自訂圖示。',
    themeDevLinkText: '主題開發指南',
    livePreviewHint: '點擊左側清單，立即於實機畫面切換預覽六款官方主題。',
    pluginsTitle: '按需啟用的沙箱擴充外掛',
    pluginsSubtitle:
      '保持核心介面輕盈乾淨，需要電子發票掃描、分帳神器或桌面寵物時再一鍵開啟。可透過下方權限膠囊檢視每個外掛的沙箱邊界。',
    pluginsSecurityNote: '外掛安裝前零程式碼執行，所有權限皆於沙箱內明確宣告、需經使用者同意才會啟用。',
    pluginDevLinkText: '外掛開發指南',
    pluginFilters: [
      { key: 'all', label: '全部外掛 (8)' },
      { key: 'data:write', label: 'data:write 帳務寫入' },
      { key: 'data:read', label: 'data:read 數據分析' },
      { key: 'storage', label: 'storage 沙箱儲存' },
      { key: 'camera', label: 'camera 相機掃描' },
      { key: 'network', label: 'network 網路連線' },
    ],
    plugins: [
      {
        name: '電子發票掃描',
        description: '離線掃描台灣電子發票 QR Code 自動帶入金額與字軌，提供發票清單與自動對獎。',
        tag: '台灣實用',
        permissions: ['camera', 'storage', 'data:write', 'network'],
      },
      {
        name: '分帳神器',
        description: '聚餐與旅遊分帳助手，支援非平分比例與即時剩餘金額計算，直接連動帳本。',
        tag: '群組協作',
        permissions: ['data:read', 'data:write'],
      },
      {
        name: '桌面寵物',
        description: '8 隻不同風格的互動寵物陪伴記帳，內含寵物小屋、親密度成長與即時反應。',
        tag: '趣味陪伴',
        permissions: ['storage'],
      },
      {
        name: '進階圖表分析',
        description: '延伸消費熱力圖與資產流向分析視圖，更深入掌握長期花費習慣。',
        tag: '數據洞察',
        permissions: ['data:read'],
      },
      {
        name: '簡易匯率換算',
        description: '記帳頁面即時顯示各國貨幣換算金額，出國旅遊刷卡付現一點即轉換台幣。',
        tag: '海外旅遊',
        permissions: ['network'],
      },
      {
        name: '預算阻擋者',
        description: '自訂單筆支出提醒上限，在下單前給自己一個溫和的冷靜確認，防止衝動消費。',
        tag: '自律工具',
        permissions: ['storage', 'data:read', 'data:write'],
      },
      {
        name: '待辦購物清單',
        description: '在首頁管理採買清單，買完勾選直接轉為支出紀錄，省去重複輸入麻煩。',
        tag: '日常效率',
        permissions: ['storage', 'data:write'],
      },
      {
        name: '記帳成就系統',
        description: '透過連續記帳與生活里程碑解鎖趣味徽章，讓每天記一筆變成輕鬆小習慣。',
        tag: '習慣養成',
        permissions: ['storage', 'data:read'],
      },
    ],
  },
  selfHost: {
    eyebrow: '03 · OPEN SOURCE & SELF-HOSTED',
    titleLine1: '想自己掌握同步？',
    titleAccent: '你的 NAS 也能成為帳務中心。',
    subtitle:
      '除了免架站的 Google Drive 個人與共用同步外，官方亦提供單容器一體化 Docker 映像檔（內建 Node.js 原生 SQLite WAL）。勾選下方參數即可即時產生可直接部署的設定。',
    cards: [
      {
        title: 'Google Drive 漸進授權',
        description: '個人備份僅申請隱藏資料夾 drive.appdata；僅在建立共用帳本時才請求 drive.file，開發者伺服器絕不經手。',
      },
      {
        title: '單一容器・原生零依賴 SQLite',
        description: '單一連接埠同時託管前端 PWA 與同步 API，無須額外架設資料庫或處理 CORS，家用 NAS 與小型 VPS 皆可秒跑。',
      },
      {
        title: '資安加固與無衝突同步',
        description: 'Per-Device Append-Only 日誌防時鐘偏差復活；PIN 採 scrypt 雜湊、內建 Rate Limiting 與 noindex 防爬蟲。',
      },
    ],
    configurator: {
      title: '自架部署參數設定器',
      modeCompose: 'Docker Compose',
      modeCli: 'Docker CLI',
      optDisableGoogleTitle: '純自架模式 (DISABLE_GOOGLE_OAUTH=1)',
      optDisableGoogleSub: '停用 Google OAuth，完全只使用本地 SQLite 與 PIN 同步',
      optNoIndexTitle: '防搜尋引擎索引 (NO_INDEX=1)',
      optNoIndexSub: '自動注入 X-Robots-Tag: noindex, nofollow 與 robots.txt',
      optTrustProxyTitle: '信任反向代理標頭 (TRUST_PROXY=1)',
      optTrustProxySub: '置於 Nginx / Caddy / Cloudflare Tunnel 後方時開啟真實 IP 限速',
      optAccessCodeTitle: '啟用前端門禁碼 (ACCESS_CODE)',
      optAccessCodeSub: '為自架網頁入口加上額外存取密碼閘門',
      tokenLabel: '管理員初始 PIN 金鑰 (SELF_HOST_ADMIN_TOKEN)',
      portLabel: '對外埠號',
      accessCodeLabel: '門禁密碼內容（啟用門禁碼時生效）',
      generateTokenBtn: '產生 32-byte 隨機金鑰',
      generatedNotice: '已於本機瀏覽器安全產生 64 字元隨機金鑰',
    },
    codeBadge: 'PRODUCTION READY · adt109119/jijun:latest',
    codeSubtitle: '純自架部署可完全自主掌控環境與資料，不依賴任何第三方雲端服務。',
    copyButton: '複製指令',
    copiedButton: '已複製',
    githubButton: '檢視 GitHub 原始碼 (MIT)',
    dockerHubButton: 'Docker Hub 映像檔',
    guideButton: '閱讀完整自架手冊',
  },
  comparison: {
    eyebrow: '04 · WHY EASY ACCOUNTING',
    titleLine1: '為什麼選擇「輕鬆記帳」？',
    titleAccent: '把最在意的原則攤開來看。',
    subtitle: '與常見商業記帳 App 的設計哲學客觀對照，幫助你快速確認它是否適合自己的記帳習慣。',
    colDimension: '比較面向',
    colTypical: '一般商業記帳 App',
    colOurs: '輕鬆記帳',
    footnote: '註：以上為針對主流免費增值（Freemium）記帳軟體常見設計之一般性客觀對照。',
    rows: [
      {
        dimension: '費用與進階功能限制',
        typicalApp: '多帳戶、雲端同步、自訂分類或週期記帳常需月費／年費訂閱解鎖',
        easyAccounting: '所有核心記帳、多帳戶、信用卡分期、同步與外掛皆永久免費，零訂閱牆',
      },
      {
        dimension: '資料存放與隱私主權',
        typicalApp: '須註冊平台帳號，消費明細集中存於商業公司伺服器',
        easyAccounting: '免註冊即開即記，資料優先存於本機 IndexedDB，開發者無法存取你的帳目',
      },
      {
        dimension: '離線能力與 AI 記帳',
        typicalApp: 'AI 語音記帳多須連網上傳對話至雲端 API，常需額外付費額度',
        easyAccounting: '100% 離線可用；58M AI 模型直接跑在裝置端，免連網且對話不離機',
      },
      {
        dimension: '跨裝置與多人共用方式',
        typicalApp: '綁定單一廠商雲端，停服或停止付費即失去同步能力',
        easyAccounting: '自由選用個人 Google Drive 或一鍵 Docker 自架伺服器，支援多人無衝突共用帳本',
      },
      {
        dimension: '外觀客製與功能擴充',
        typicalApp: '主題與附加功能多為封閉付費包，難以依個人需求增減',
        easyAccounting: '內建 6+ 官方主題與 JSON 匯入，搭配沙箱外掛系統按需安裝（發票掃描、分帳等）',
      },
      {
        dimension: '透明度與資料匯出自由',
        typicalApp: '閉源運作，部分 App 限制免費匯出或採用專有封閉格式',
        easyAccounting: 'MIT 開源程式碼公開可檢視；隨時一鍵匯出完整 JSON 備份與報表 CSV，絕不鎖死資料',
      },
    ],
  },
  faq: {
    eyebrow: '05 · FAQ',
    titleLine1: '開始之前，',
    titleAccent: '你可能想知道的事。',
    subtitle: '關於免費與廣告機制、Android 版與網頁版差異、離線 AI 隱私與資料移轉的完整解答。',
    items: [
      {
        question: '核心功能真的完全免費嗎？開發與營運怎麼維持？',
        answer:
          '是的，所有核心記帳、多帳戶、信用卡管理、退休模擬、Google Drive 同步、主題與外掛都不設月費訂閱或功能付費牆。官方託管版與 Android App 透過少量非干擾廣告（Google AdSense / AdMob）與開發者自願贊助維持營運；如果你想享受完全無廣告的畫面，也可以在設定中「觀看一則獎勵廣告」直接獲得 7 天免廣告體驗。若使用官方 Docker 映像檔自行架設，更能完全掌控執行環境。',
      },
      {
        question: 'Google Play 的 Android App 和網頁版（PWA）有什麼差別？資料相通嗎？',
        answer:
          '兩者採用同一套核心架構與完全相容的資料格式。網頁版打開瀏覽器即可跨平台（iOS、Android、Windows、macOS）使用並可安裝為 PWA；Google Play Android 原生版則額外提供 4 款桌面小工具（包含發票載具條碼、今日收支與預算、快速分類與月曆金流）、更穩定的原生本地通知提醒，以及更貼近原生應用的流暢度。無論你先用網頁版或 Android 版，日後都能透過 Google Drive、Docker 自架伺服器或 JSON 檔案無縫轉移資料。',
      },
      {
        question: '離線 AI 語音記帳真的不需要網路嗎？會不會偷傳我的消費紀錄？',
        answer:
          '真的完全不需要網路。當你在「設定 → 實驗室」開啟 AI 離線助手並首次下載約數十 MB 的輕量 58M 量化模型後，模型權重會快取在裝置本地（OPFS），所有語意解析都在瀏覽器／手機本地端以 WebAssembly 執行。你的語音文字與消費內容不會傳送到任何外部 AI 伺服器；即使還沒下載模型，系統也會自動切換為離線規則引擎協助解析。',
      },
      {
        question: '我的帳本資料放在哪裡？換手機或清除瀏覽器資料會不見嗎？',
        answer:
          '預設狀態下，網頁版資料存在你裝置瀏覽器的 IndexedDB，Android 原生版（v2.1.9.7 起）則改採原生 SQLite 資料庫保存，開發者無法存取。為了防止換機、遺失手機或誤清快取導致資料遺失，建議在「設定 → 雲端備份與同步」開啟個人 Google Drive 自動備份（存放於專屬隱藏資料夾），或連線到你自架的 Docker 同步伺服器，也可以隨時一鍵匯出 JSON 備份檔案自行保存。',
      },
      {
        question: '為什麼手機空間接近全滿時，網頁版的記帳資料有可能不見？要怎麼解決與預防？',
        answer:
          '網頁版（PWA）將帳本儲存在瀏覽器的 IndexedDB 中；當手機或電腦的儲存空間接近全滿時，多數瀏覽器（如 Chrome、Edge、Safari 等）為了釋放空間，可能會自動清除未標記為「持久化」的網站資料（包含 IndexedDB），而 iOS Safari 對未加入主畫面且超過 7 天未開啟的網站也有自動清理機制的限制。輕鬆記帳已在啟動時自動呼叫 navigator.storage.persist() 向瀏覽器申請持久化保護，並於 Android 原生版改用 SQLite 避免快取被清。為求萬無一失，建議採取四個做法：1) 將網頁版「加入主畫面／安裝為 PWA」（iOS 與 Android 皆能大幅降低被清除機率）；2) 手機保留適度剩餘空間，避免長期接近全滿；3) 開啟 Google Drive 或 Docker 自架自動備份與同步，或定期匯出 JSON 備份檔；4) 避免在無痕／私密瀏覽模式日常記帳。Android 用戶亦推薦直接使用 Google Play 原生版獲得更穩定的原生 SQLite 儲存。',
      },
      {
        question: '信用卡自動扣繳會不會把我的生活支出重複計算兩次？',
        answer:
          '不會。當你刷卡消費時系統會記錄為當期日常支出並佔用可用額度；到了繳款日進行手動或自動「扣繳平帳」時，扣款紀錄採用專屬還款／轉帳口徑處理，正確扣除銀行帳戶餘額並沖銷信用卡待繳帳單，但不會再次計入日常支出統計，帳目清楚不重複。',
      },
      {
        question: '如果未來不想使用了，如何完整帶走或刪除我的所有資料？',
        answer:
          '你的資料完全屬於你。隨時都能在設定頁一鍵「匯出資料」取得完整標準 JSON 備份檔。若希望徹底刪除，只需清除 App／瀏覽器的本機儲存資料；若曾啟用 Google Drive 備份，可至 Google 帳號的「安全性 → 第三方應用程式存取權」移除授權並刪除雲端應用程式資料。詳細步驟也可參閱我們的隱私權政策頁面。',
      },
      {
        question: '我想自己架設 Docker 同步伺服器，需要很高的硬體規格嗎？',
        answer:
          '不需要。官方 Docker 映像檔（adt109119/jijun:latest）採用 Node.js 原生 SQLite（WAL 模式）單容器一體化設計，不需額外安裝 MySQL 或 PostgreSQL，記憶體佔用極低，一般家用 NAS（Synology / QNAP）、入門 VPS 或樹莓派都能輕鬆運行，搭配 Nginx、Caddy 或 Cloudflare Tunnel 加上 HTTPS 即可讓全家人安全跨裝置同步。',
      },
    ],
  },
  bottomCta: {
    eyebrow: 'START SIMPLY',
    titleLine1: '從今天開始，',
    titleAccent: '讓每一筆日常都有所依循。',
    subtitle: '不需要註冊、不需要綁定信用卡，現在就能直接開啟網頁版使用，或在 Android 裝置準備迎接 Google Play 原生版。',
    androidTip: '已在網頁版累積的紀錄，未來可透過 Google Drive 同步或 JSON 匯入一秒帶進 Play 商店 App。',
  },
  footer: {
    tagline: '平靜、離線優先、永久免訂閱的現代化個人與家庭記帳工具。',
    colProduct: '開始使用',
    colOpenSource: '開源與社群',
    colLegal: '隱私與授權',
    webAppLink: '開啟網頁版 (PWA)',
    playStoreLink: 'Google Play 商店',
    githubRepo: 'GitHub 原始碼',
    githubIssues: '問題回報與建議',
    dockerHub: 'Docker Hub 自架映像檔',
    selfHostDocs: '純自架部署手冊',
    buyMeACoffee: '贊助開發者 (Buy me a Coffee)',
    privacyPolicy: '隱私權政策',
    licenseTerms: '授權條款與開源聲明',
    roadmapLink: '產品路線圖 (Roadmap)',
    docsLink: '文件中心 (Docs)',
    contactEmailLabel: '開發者信箱',
    copyrightPrefix: '版權所有',
    mitNotice: '原始碼採 MIT License 授權；品牌圖示與視覺資產版權歸作者保留。',
    backToTop: '回到頂部 ↑',
  },
  roadmapPage: {
    backHome: '返回首頁',
    badge: 'PRODUCT ROADMAP & EVOLUTION',
    titleLine1: '一步一腳印，',
    titleAccent: '持續打磨你的記帳工具。',
    subtitle:
      '我們把正在推進的工作、接下來的規劃方向，以及過去幾個重要版本的真實演進公開整理在這裡。所有更新皆以資料安全、離線穩定與零月費訂閱為前提。',
    filters: [
      { key: 'all', label: '全部階段' },
      { key: 'now', label: '進行中' },
      { key: 'next', label: '未來規劃' },
      { key: 'shipped', label: '已上線演進' },
    ],
    statusLabels: {
      now: '進行中',
      next: '未來規劃',
      shipped: '已上線',
    },
    milestones: [
      {
        id: 'play-store-launch',
        status: 'now',
        phaseLabel: 'NOW · 近期重點',
        timeframe: '2027 Q1 – 進行中',
        title: 'Google Play 商店 Android 原生正式上架',
        summary:
          '已完成原生 SQLite 持久化儲存與 5 款 Android 桌面 Widget（新增計算機直接記帳小工具，並支援發票載具條碼、預算進度、快速分類、月曆金流動態主題同步），正進行 Google Play Data Safety 與廣告隱私選項合規送審。',
        highlights: [
          '補齊獨立雙語隱私權政策、資料清除／刪除指引與權限最小化審查',
          '完成 Android 原生 SQLite 資料庫遷移、啟動畫面與 Google 登入修復',
          '確保網頁版 PWA 與 Google Play 版 100% 無縫資料互通',
        ],
        tags: ['Android', 'Google Play', '5 Widgets', 'SQLite'],
      },
      {
        id: 'on-device-ai-refinement',
        status: 'now',
        phaseLabel: 'NOW · 持續優化',
        timeframe: '持續推進',
        title: '端側離線 AI Protocol v2.1 與收據辨識演進',
        summary:
          '推進 Protocol v2.1 多工具與多筆動作清單、收據辨識與功能開關降級，搭配 v5 自訂 LLM 資料增強管線與 58M 量化小模型（wllama / WASM），持續提升台灣日常口語的離線識別表現。',
        highlights: [
          '擴充多筆動作清單解析、收據辨識與更完整的離線規則降級覆蓋',
          '優化 OPFS 本機模型快取管理與版本更新體驗',
        ],
        tags: ['On-Device AI', 'WASM', 'Protocol v2.1'],
      },
      {
        id: 'i18n-in-app',
        status: 'next',
        phaseLabel: 'NEXT · 規劃方向',
        timeframe: '下一階段',
        title: 'App 內多語言介面支援（i18n）',
        summary:
          '將原本以繁體中文為主的應用程式介面模組化為多語系架構，優先支援繁體中文與英文介面切換，讓更多海外與英文使用者順暢上手。',
        highlights: [
          '建立系統分類、報表、設定頁與新手導覽的多語系字典',
          '支援依系統語系自動切換並保留手動語系偏好',
        ],
        tags: ['i18n', 'English UI', 'Global'],
      },
      {
        id: 'more-charts-insights',
        status: 'next',
        phaseLabel: 'NEXT · 規劃方向',
        timeframe: '規劃中',
        title: '更多視覺化圖表類型與長線資產視圖',
        summary:
          '在既有圓餅圖、預算水位、月曆金流、跨月比較與退休蒙地卡羅模擬的基礎上，持續擴充更直觀的趨勢與淨資產分析維度。',
        highlights: [
          '長期淨資產成長折線與儲蓄率趨勢檢視',
          '深化退休模擬情境對照與更彈性的自訂報表篩選',
        ],
        tags: ['Analytics', 'Charts', 'Retirement'],
      },
      {
        id: 'ecosystem-selfhost-polish',
        status: 'next',
        phaseLabel: 'NEXT · 生態擴展',
        timeframe: '長期演進',
        title: '擴充主題／外掛生態與 Docker 自架體驗升級',
        summary:
          '持續擴展沙箱外掛 API 能力與開發文件，並精進 Docker 自架伺服器管理員控制台與備份維運體驗。',
        highlights: [
          '提供更多社群可參考的外掛與主題開發範本',
          '持續強化自架後端熱備份、跨裝置同步效能與診斷工具',
        ],
        tags: ['Plugins', 'Themes', 'Docker Self-Host'],
      },
      {
        id: 'v2-1-10',
        status: 'shipped',
        phaseLabel: 'SHIPPED · v2.1.9.7 – v2.1.10.2',
        timeframe: '2026.12',
        title: 'Android 計算機小工具、原生 SQLite 與隱私／同步強化',
        summary:
          '推出全新 Android 桌面計算機直接記帳小工具與行事曆升級（5 款 Widget 同步跟隨主題配色）、Android 原生 SQLite 持久化儲存層、完整資料清除功能與共用帳本同步隔離。',
        highlights: [
          '桌面免開 App 直接四則運算記帳、切換日期與滑動選分類，回 App 自動匯入',
          '設定頁新增清空帳本／恢復原廠／刪除雲端備份，備份補齊偏好設定與聯絡人頭像',
          '自架模式支援僅限 CLI 管理帳號、跨網域同步修復、介面手感與寵物外掛大幅升級',
        ],
        tags: ['v2.1.10.2', 'SQLite', '5 Widgets', 'Privacy'],
      },
      {
        id: 'v2-1-9',
        status: 'shipped',
        phaseLabel: 'SHIPPED · v2.1.9.0 – v2.1.9.6',
        timeframe: '2026.11 – 2026.12',
        title: 'Docker 純自架伺服器、退休歷史重演與全站安全加固',
        summary:
          '正式推出官方 Docker Hub 單容器映像檔（Node.js 原生 SQLite WAL）、退休蒙地卡羅歷史重演引擎（台灣 IR0001 / 0050 / S&P 500）與設定頁分層改版。',
        highlights: [
          'Per-Device Append-Only 日誌與 5 段去重鍵支援跨帳號自架共用帳本',
          '全站單元測試突破 2,829 項、XSS 白名單與慢網路 5 秒快取極速開啟',
          '明細頁欠款「待收／待還」方向一目了然與財務浮點精度全面收斂',
        ],
        tags: ['v2.1.9.6', 'Docker SQLite', 'Monte Carlo'],
      },
      {
        id: 'v2-1-8',
        status: 'shipped',
        phaseLabel: 'SHIPPED · v2.1.8.x',
        timeframe: '2026.10',
        title: '信用卡出帳分離、自動扣繳與端側 58M AI 上線',
        summary:
          '針對台灣真實信用卡使用情境深度重構，並導入瀏覽器端 58M WASM 離線語音記帳與收支月曆繳款圓點標記。',
        highlights: [
          '分離「準備繳納（已出帳）」與「即時消費（未出帳）」，支援商家延遲請款一鍵遞延下期',
          '到期自動扣繳平帳與 FIFO 帳單沖銷，徹底消除生活支出重複計算',
          '會計總額原則分離收支篩選、週期與分期月底基準日錨定防漂移',
        ],
        tags: ['v2.1.8', 'Credit Cards', '58M AI'],
      },
      {
        id: 'v2-1-0-7',
        status: 'shipped',
        phaseLabel: 'SHIPPED · v2.1.0 – v2.1.7',
        timeframe: '2025 – 2026.09',
        title: '多帳本無衝突共用、主題商店與沙箱外掛架構',
        summary:
          '從個人 PWA 記帳進化為高度可擴充的個人與家庭財務平台，導入多帳戶、多帳本、群組分帳與開放外掛生態。',
        highlights: [
          'Google Drive 漸進式授權與 Per-Device 無衝突共用帳本同步',
          '四態外觀切換（系統／淺色／深色／自訂）與 6 大官方主題商店',
          '10 款沙箱隔離官方外掛（電子發票掃描、分帳神器、桌面寵物等）與互動新手導覽',
        ],
        tags: ['Shared Ledger', 'Themes', 'Plugins'],
      },
      {
        id: 'v2-0-0',
        status: 'shipped',
        phaseLabel: 'SHIPPED · v2.0.0',
        timeframe: '2024.07',
        title: '輕鬆記帳 2.0 現代化離線 PWA 全面重構',
        summary:
          '以原生 ES6 模組、Tailwind CSS 與 IndexedDB 重新打造，建立首屏零負擔、本機優先儲存與自動版本更新機制。',
        highlights: [
          '從 localStorage 遷移至 IndexedDB，提供完整 JSON 備份與向下相容匯入',
          '確立溫潤日系侘寂視覺語言、預算水位圖與計算機小鍵盤核心體驗',
        ],
        tags: ['v2.0.0', 'PWA', 'IndexedDB'],
      },
    ],
    feedbackEyebrow: 'OPEN FEEDBACK',
    feedbackTitle: '有想要的新功能或改進建議嗎？',
    feedbackDesc:
      '「輕鬆記帳」是開源專案，許多核心功能（如延遲請款遞延、待收待還標示、Docker 自架）都來自真實使用者的回饋。歡迎到 GitHub Issues 提出想法，或查看完整版本發布紀錄。',
    feedbackIssueBtn: '前往 GitHub 提出建議',
    feedbackReleasesBtn: '查看完整更新紀錄',
  },
  privacyPage: {
    backHome: '返回首頁',
    badge: 'GOOGLE PLAY & WEB 隱私保護聲明',
    title: '隱私權政策',
    lastUpdated: '最後更新日期：2026 年 12 月',
    intro:
      '感謝您使用「輕鬆記帳（Easy Accounting）」（包含網頁版 PWA、Android 原生應用程式與官方自架套件，以下簡稱本應用程式）。我們以「本機優先、最小權限」為核心原則設計本軟體，請閱讀以下政策以清楚了解您的資料如何被處理與保護。',
    sections: [
      {
        heading: '1. 本機優先資料儲存（Local-First）',
        paragraphs: [
          '您的所有收支紀錄、帳戶餘額、預算設定、自訂分類與帳本結構，預設皆直接儲存在您個人裝置的本機資料庫（瀏覽器 IndexedDB 或 Android App 私有儲存空間）中。',
          '使用本應用程式不需要註冊任何開發者帳號；開發者與任何第三方伺服器均不會主動收集、讀取或上傳您的個人帳務內容。',
        ],
      },
      {
        heading: '2. 端側離線 AI 語音記帳助手',
        paragraphs: [
          '若您選擇於「實驗室」啟用 AI 離線語音記帳功能，應用程式會自遠端公開模型儲存庫下載輕量開源語言模型權重並快取至您裝置本地（OPFS）。',
          '所有語音轉文字後之語意解析與分類推論皆 100% 於您的裝置本機執行，您的消費描述與記帳對話絕不會傳送至開發者或任何第三方 AI 伺服器。',
        ],
      },
      {
        heading: '3. 雲端備份與多人共用帳本（Google Drive 漸進式授權）',
        paragraphs: [
          '雲端同步為完全選用功能。若您選擇啟用 Google Drive 備份與同步，本應用程式會透過 Google Identity Services / Google APIs 依實際需求採漸進式權限申請：',
        ],
        bullets: [
          '個人備份與跨裝置同步（drive.appdata）：僅存取您 Google Drive 中專屬於本應用程式的隱藏資料夾，無法讀取您雲端硬碟中的其他檔案。',
          '多人共用帳本（drive.file）：僅於您主動建立或加入共用帳本時額外請求，存取範圍嚴格限於由本應用程式建立或您明確授權之共用帳本檔案。',
          '您的備份與同步資料直接傳輸於您的裝置與您個人的 Google Drive 之間，開發者伺服器不經手、不留存亦無法檢視您的帳務資料。',
        ],
      },
      {
        heading: '4. Docker 純自架同步伺服器',
        paragraphs: [
          '若您選擇連線至自行部署的 Docker 同步伺服器，您的所有帳務同步資料、帳號資訊與備份皆完全由您自行託管的伺服器儲存與管理，與開發者完全無關。',
        ],
      },
      {
        heading: '5. 裝置權限與選用外掛用途說明',
        paragraphs: ['本應用程式僅在您主動開啟對應功能時請求最小必要裝置權限：'],
        bullets: [
          '相機權限（Camera）：僅於您主動啟用「電子發票掃描」外掛並掃描發票 QR Code 時使用，畫面影像僅在裝置本地解碼，絕不上傳或儲存影像。',
          '通知權限（Notifications）：僅於您開啟「每日記帳提醒」時用於排程本機提醒通知。',
          '網路連線權限（Internet）：用於選用之 Google Drive 同步、自架伺服器同步、檢查版本更新、下載選用之離線 AI 模型／主題／外掛，以及載入營運廣告。',
        ],
      },
      {
        heading: '6. 廣告與第三方服務',
        paragraphs: [
          '為維持免費版本與基礎開發維運，官方網頁版與 Google Play Android 版本使用了 Google AdSense 與 Google AdMob 提供廣告內容（含選用之獎勵廣告，觀看後可暫時關閉廣告 7 天）。',
          'Google 及其廣告合作夥伴可能會依其隱私規範收集裝置識別碼、IP 位址或 Cookie 等匿名互動資訊，以提供個人化或非個人化廣告。您可隨時於裝置系統設定或 Google 廣告設定中管理廣告偏好，詳情請參閱 Google 隱私權政策（https://policies.google.com/privacy）。',
        ],
      },
      {
        heading: '7. 資料匯出與完整刪除指引（Data Deletion）',
        paragraphs: [
          '您對自己的財務資料擁有完全控制權，隨時可以匯出完整 JSON 備份或永久刪除所有資料：',
        ],
        bullets: [
          '刪除本機資料（Android App）：前往手機「系統設定 → 應用程式 → 輕鬆記帳 → 儲存空間與快取 → 清除儲存空間」，或直接解除安裝本應用程式。',
          '刪除本機資料（網頁版 PWA）：透過瀏覽器的網站設定清除 jijun.the-walking-fish.com 之網站資料（IndexedDB 與快取）。',
          '刪除 Google Drive 雲端資料與撤銷授權：登入您的 Google 帳號，前往「安全性 → 您與第三方應用程式和服務的連結」，移除「輕鬆記帳」的存取權限，並於 Google Drive「設定 → 管理應用程式」中刪除隱藏應用程式資料（共用帳本檔案亦可直接於 Google Drive 刪除）。',
          '刪除自架伺服器資料：請聯繫您的自架伺服器管理員，透過官方 Admin CLI 或刪除容器掛載之 SQLite 資料目錄完成移除。',
        ],
      },
      {
        heading: '8. 隱私權政策修訂',
        paragraphs: [
          '隨著功能演進或法規更新，我們可能會適時修訂本隱私權政策，並於本頁面更新修訂日期。重大變更亦會同步記載於專案更新日誌中。',
        ],
      },
    ],
    contactHeading: '9. 聯絡我們與問題回報',
    contactIntro:
      '若您對本隱私權政策、資料安全或資料刪除流程有任何疑問，歡迎透過以下官方管道與開發者聯繫：',
    contactEmailPrefix: '開發者聯絡信箱：',
    contactGithubPrefix: 'GitHub 問題回報與討論：',
  },
  licensePage: {
    backHome: '返回首頁',
    badge: 'OPEN SOURCE & COPYRIGHT',
    title: '授權條款與開源聲明',
    subtitle: '「輕鬆記帳」的原始碼採 MIT License 開放授權，同時保留品牌圖示設計版權，並在此感謝所有讓本專案得以誕生的開源社群。',
    projectLabel: '專案名稱：輕鬆記帳（Easy Accounting）',
    copyrightLine: 'Copyright © 2023–2026 ADT109119 (The walking fish 步行魚)',
    mitHeading: '原始碼授權（MIT License）',
    mitIntro: '本軟體之原始碼依下列 MIT 授權條款免費開放使用、修改與散佈：',
    assetsHeading: '圖示與視覺資產版權保留（Exceptions to the MIT License）',
    assetsBody: [
      '上述 MIT License 僅適用於本軟體的原始碼。所有品牌視覺資產（包含但不限於應用程式圖示、Logo 與 assets／icon 目錄下之原創圖形設計）皆不適用 MIT License。',
      '作者嚴格保留上述視覺資產與圖示設計之版權。未經版權所有者明確書面許可，不得複製、修改、散佈或用於其他商業／非商業專案。',
    ],
    thirdPartyHeading: '第三方開源函式庫聲明',
    thirdPartyIntro: '「輕鬆記帳」使用並感謝以下優秀的開源專案與服務：',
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
    previewBadge: '介面預覽示意・可替換實機截圖',
    dropHintPrefix: '截圖檔名',
    sizeLabel: '建議尺寸',
  },
};
