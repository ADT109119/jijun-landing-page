export type PlayStoreStatus = 'coming_soon' | 'beta' | 'live';
export type Locale = 'zh-TW' | 'en';
export type PageSlug = '' | 'roadmap' | 'docs' | 'privacy' | 'license';

export const siteConfig = {
  /**
   * 部署網域（上線前請更新為你的正式網域，不含結尾斜線）
   * 同步影響 canonical、hreflang、Open Graph 與 sitemap.xml
   */
  siteUrl: 'https://easyaccounting.the-walking-fish.com',

  /** 既有線上 PWA 網頁版入口 */
  webAppUrl: 'https://jijun.the-walking-fish.com',

  /** 目前穩定版本號（以徽章低調標示） */
  version: '2.1.9.6',

  /** Android Package ID */
  androidPackageId: 'com.walkingfish.easyaccounting',

  /**
   * Google Play 上架狀態集中控制：
   * - 'coming_soon'：尚未公開上架（按鈕標示「即將上架 / 搶先關注」）
   * - 'beta'       ：封閉測試／搶先體驗中（按鈕標示「加入 Android 搶先體驗」，開啟 url）
   * - 'live'       ：已正式上架（按鈕升級為正式「立即下載 Google Play」，開啟 url）
   */
  playStore: {
    status: 'coming_soon' as PlayStoreStatus,
    url: 'https://play.google.com/store/apps/details?id=com.walkingfish.easyaccounting',
  },

  brand: {
    zh: '輕鬆記帳',
    en: 'Easy Accounting',
    authorZh: 'The walking fish 步行魚',
    authorEn: 'The walking fish',
    handle: 'ADT109119',
    copyrightYears: '2023–2026',
  },

  /**
   * 開發者聯絡信箱（Google Play 送審與隱私權政策用）
   * 填入後會自動顯示於 /privacy、/en/privacy 與頁尾聯絡區塊；留空則僅顯示 GitHub Issues。
   */
  contactEmail: '',

  links: {
    github: 'https://github.com/ADT109119/jijun',
    githubIssues: 'https://github.com/ADT109119/jijun/issues',
    githubReleases: 'https://github.com/ADT109119/jijun/releases',
    selfHostGuide: 'https://github.com/ADT109119/jijun/blob/main/SELF_HOST.md',
    themeDevGuide: 'https://github.com/ADT109119/jijun/blob/main/THEME_DEV_GUIDE.md',
    pluginDevGuide: 'https://github.com/ADT109119/jijun/blob/main/PLUGIN_DEV_GUIDE.md',
    dockerHub: 'https://hub.docker.com/r/adt109119/jijun',
    buyMeACoffee: 'https://buymeacoffee.com/thewalkingfish',
  },

  dockerImage: 'adt109119/jijun:latest',

  github: {
    repo: 'ADT109119/jijun',
    /** Verified snapshot from https://api.github.com/repos/ADT109119/jijun */
    fallbackStars: 92,
    fallbackForks: 34,
  },
} as const;

export function getLocalizedPath(locale: Locale, slug: PageSlug): string {
  if (locale === 'en') {
    return slug ? `/en/${slug}/` : '/en/';
  }
  return slug ? `/${slug}/` : '/';
}

export function getLocalizedDocPath(locale: Locale, docSlug?: string): string {
  const clean = docSlug ? docSlug.replace(/^\/+|\/+$/g, '') : '';
  if (locale === 'en') {
    return clean ? `/en/docs/${clean}/` : '/en/docs/';
  }
  return clean ? `/docs/${clean}/` : '/docs/';
}

export function getAbsoluteUrl(pathname: string): string {
  const base = siteConfig.siteUrl.replace(/\/+$/, '');
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${base}${normalized}`;
}
