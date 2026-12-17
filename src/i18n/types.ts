import type { ScreenshotSlotId } from '../config/screenshots';

export type PluginPermission = 'all' | 'data:write' | 'data:read' | 'storage' | 'camera' | 'network';

export interface NavCopy {
  features: string;
  ecosystem: string;
  selfHost: string;
  compare: string;
  faq: string;
  roadmap: string;
  docs: string;
  githubLabel: string;
  openWebApp: string;
  switchLocaleLabel: string;
  switchLocaleShort: string;
  menuToggle: string;
}

export interface CtaCopy {
  webAppPrimary: string;
  webAppHint: string;
  playStoreComingSoon: string;
  playStoreComingSoonSub: string;
  playStoreBeta: string;
  playStoreBetaSub: string;
  playStoreLive: string;
  playStoreLiveSub: string;
  playStoreNotice: string;
}

export interface HeroSlideItem {
  slotId: ScreenshotSlotId;
  tabLabel: string;
  topKicker: string;
  topTitle: string;
  bottomKicker: string;
  bottomTitle: string;
}

export interface SignalItem {
  icon: 'open' | 'offline' | 'privacy' | 'free';
  title: string;
  subtitle: string;
}

export interface WidgetItem {
  icon: 'barcode' | 'wallet' | 'bolt' | 'calendar';
  title: string;
  description: string;
}

export interface BentoFeatureCard {
  index: string;
  kicker: string;
  title: string;
  summary: string;
  bullets: string[];
  badge?: string;
}

export interface PluginItem {
  name: string;
  description: string;
  tag: string;
  permissions: Exclude<PluginPermission, 'all'>[];
}

export interface ComparisonRow {
  dimension: string;
  typicalApp: string;
  easyAccounting: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PrivacySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ThirdPartyLib {
  name: string;
  license: string;
  copyright: string;
  url: string;
}

export type RoadmapStatus = 'now' | 'next' | 'shipped';

export interface RoadmapMilestone {
  id: string;
  status: RoadmapStatus;
  phaseLabel: string;
  timeframe: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SiteDictionary {
  locale: 'zh-TW' | 'en';
  htmlLang: string;
  brandName: string;
  seo: {
    homeTitle: string;
    homeDescription: string;
    roadmapTitle: string;
    roadmapDescription: string;
    privacyTitle: string;
    privacyDescription: string;
    licenseTitle: string;
    licenseDescription: string;
  };
  nav: NavCopy;
  cta: CtaCopy;
  hero: {
    versionLabel: string;
    eyebrow: string;
    headlineLine1: string;
    headlineLine2Prefix: string;
    headlineLine2Accent: string;
    headlineLine2Suffix: string;
    subheadline: string;
    promises: string[];
    slotCaption: string;
    slides: HeroSlideItem[];
  };
  signalStrip: SignalItem[];
  androidWidgets: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    description: string;
    widgets: WidgetItem[];
    pwaNote: string;
  };
  coreFeatures: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    cards: {
      offlineKeypad: BentoFeatureCard;
      aiVoice: BentoFeatureCard;
      analyticsRetirement: BentoFeatureCard;
      creditCard: BentoFeatureCard;
      sharedLedger: BentoFeatureCard;
    };
  };
  ecosystem: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    themesTitle: string;
    themesSubtitle: string;
    themeModesNote: string;
    themeDevLinkText: string;
    livePreviewHint: string;
    pluginsTitle: string;
    pluginsSubtitle: string;
    pluginsSecurityNote: string;
    pluginDevLinkText: string;
    pluginFilters: { key: PluginPermission; label: string }[];
    plugins: PluginItem[];
  };
  selfHost: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    cards: {
      title: string;
      description: string;
    }[];
    configurator: {
      title: string;
      modeCompose: string;
      modeCli: string;
      optDisableGoogleTitle: string;
      optDisableGoogleSub: string;
      optNoIndexTitle: string;
      optNoIndexSub: string;
      optTrustProxyTitle: string;
      optTrustProxySub: string;
      optAccessCodeTitle: string;
      optAccessCodeSub: string;
      tokenLabel: string;
      portLabel: string;
      accessCodeLabel: string;
      generateTokenBtn: string;
      generatedNotice: string;
    };
    codeBadge: string;
    codeSubtitle: string;
    copyButton: string;
    copiedButton: string;
    githubButton: string;
    dockerHubButton: string;
    guideButton: string;
  };
  comparison: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    colDimension: string;
    colTypical: string;
    colOurs: string;
    footnote: string;
    rows: ComparisonRow[];
  };
  faq: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    items: FaqItem[];
  };
  bottomCta: {
    eyebrow: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    androidTip: string;
  };
  footer: {
    tagline: string;
    colProduct: string;
    colOpenSource: string;
    colLegal: string;
    webAppLink: string;
    playStoreLink: string;
    githubRepo: string;
    githubIssues: string;
    dockerHub: string;
    selfHostDocs: string;
    buyMeACoffee: string;
    privacyPolicy: string;
    licenseTerms: string;
    roadmapLink: string;
    docsLink: string;
    contactEmailLabel: string;
    copyrightPrefix: string;
    mitNotice: string;
    backToTop: string;
  };
  roadmapPage: {
    backHome: string;
    badge: string;
    titleLine1: string;
    titleAccent: string;
    subtitle: string;
    filters: { key: 'all' | RoadmapStatus; label: string }[];
    statusLabels: Record<RoadmapStatus, string>;
    milestones: RoadmapMilestone[];
    feedbackEyebrow: string;
    feedbackTitle: string;
    feedbackDesc: string;
    feedbackIssueBtn: string;
    feedbackReleasesBtn: string;
  };
  privacyPage: {
    backHome: string;
    badge: string;
    title: string;
    lastUpdated: string;
    intro: string;
    sections: PrivacySection[];
    contactHeading: string;
    contactIntro: string;
    contactEmailPrefix: string;
    contactGithubPrefix: string;
  };
  licensePage: {
    backHome: string;
    badge: string;
    title: string;
    subtitle: string;
    projectLabel: string;
    copyrightLine: string;
    mitHeading: string;
    mitIntro: string;
    assetsHeading: string;
    assetsBody: string[];
    thirdPartyHeading: string;
    thirdPartyIntro: string;
    libraries: ThirdPartyLib[];
  };
  placeholder: {
    previewBadge: string;
    dropHintPrefix: string;
    sizeLabel: string;
  };
}
