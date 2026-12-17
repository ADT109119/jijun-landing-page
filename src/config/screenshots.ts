export type ScreenshotSlotId =
  | 'heroHome'
  | 'androidWidgets'
  | 'featureOffline'
  | 'featureAnalytics'
  | 'featureCreditCard'
  | 'themeLight'
  | 'themeDark'
  | 'themeSakura'
  | 'themeOcean'
  | 'themeCyberpunk'
  | 'themeTwilight';

export interface ThemePalette {
  bg: string;
  surface: string;
  primary: string;
  accent: string;
  income: string;
  expense: string;
  text: string;
  textMuted: string;
  border: string;
  isDark: boolean;
}

export interface ScreenshotSlotMeta {
  id: ScreenshotSlotId;
  /** 放置在 public/screenshots/ 下的檔名（支援 .png / .webp / .jpg） */
  filename: string;
  recommendedSize: string;
  mockupStyle: 'home' | 'widgets' | 'keypad' | 'analytics' | 'credit-card' | 'theme';
  label: {
    zh: string;
    en: string;
  };
  description?: {
    zh: string;
    en: string;
  };
  captureHint: {
    zh: string;
    en: string;
  };
  palette?: ThemePalette;
}

export const screenshotSlots: Record<ScreenshotSlotId, ScreenshotSlotMeta> = {
  heroHome: {
    id: 'heroHome',
    filename: 'hero-home.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'home',
    label: {
      zh: '首頁總覽與預算水位',
      en: 'Home Overview & Budget Wave',
    },
    captureHint: {
      zh: '已預載實機截圖，可隨時覆蓋為最新乾淨範例截圖',
      en: 'Preloaded with real screenshot; overwrite anytime with updated capture',
    },
  },
  androidWidgets: {
    id: 'androidWidgets',
    filename: 'android-widgets.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'widgets',
    label: {
      zh: 'Android 桌面小工具實景',
      en: 'Android Home Screen Widgets',
    },
    captureHint: {
      zh: '依 Android 原生 XML／Java 規格還原 4 款桌面 Widget（發票載具條碼、今日收支與預算、快速分類、月曆金流）',
      en: 'Faithful visual reconstruction from Android XML/Java specs of all 4 native home-screen widgets',
    },
  },
  featureOffline: {
    id: 'featureOffline',
    filename: 'feature-add-keypad.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'keypad',
    label: {
      zh: '計算機小鍵盤與快速記帳',
      en: 'Calculator Keypad & Quick Entry',
    },
    captureHint: {
      zh: '已預載實機截圖，可隨時覆蓋為最新乾淨範例截圖',
      en: 'Preloaded with real screenshot; overwrite anytime with updated capture',
    },
  },
  featureAnalytics: {
    id: 'featureAnalytics',
    filename: 'feature-analytics.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'analytics',
    label: {
      zh: '收支分析與圓餅統計',
      en: 'Expense Analytics & Donut Chart',
    },
    captureHint: {
      zh: '已預載實機收支分析截圖，可隨時覆蓋為最新月曆／退休模擬畫面',
      en: 'Preloaded with real analytics screenshot; overwrite anytime',
    },
  },
  featureCreditCard: {
    id: 'featureCreditCard',
    filename: 'feature-credit-card.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'credit-card',
    label: {
      zh: '信用卡出帳分離與分期管理',
      en: 'Credit Card Billing & Installments',
    },
    captureHint: {
      zh: '已預載 v2.1.9.6 實機信用卡雙欄（準備繳納／即時未出帳）截圖',
      en: 'Preloaded real v2.1.9.6 credit card billing split (billed vs. unbilled) screenshot',
    },
  },
  themeLight: {
    id: 'themeLight',
    filename: 'theme-light.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'theme',
    label: { zh: '侘寂經典（預設淺色）', en: 'Wabi-sabi Light' },
    description: {
      zh: '溫潤米白紙感搭深青灰與鼠尾草綠，長時間記帳依然清爽平靜。',
      en: 'Warm paper neutrals with deep slate teal and sage green for effortless calm.',
    },
    captureHint: { zh: '已預載預設淺色主題首頁截圖', en: 'Preloaded default light theme screenshot' },
    palette: {
      bg: '#F5F5F3',
      surface: '#FFFFFF',
      primary: '#334A52',
      accent: '#E2B67A',
      income: '#6A9C89',
      expense: '#B95A5A',
      text: '#2D3748',
      textMuted: '#64748B',
      border: '#E2E4DF',
      isDark: false,
    },
  },
  themeDark: {
    id: 'themeDark',
    filename: 'theme-dark.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'theme',
    label: { zh: '深色模式 (Dark Mode)', en: 'Dark Mode' },
    description: {
      zh: '支援跟隨系統自動切換的護眼深色主題，夜晚睡前對帳不刺眼。',
      en: 'System-aware dark mode engineered for comfortable late-night logging.',
    },
    captureHint: { zh: '護眼深色主題首頁截圖', en: 'Dark Mode home screen' },
    palette: {
      bg: '#0F172A',
      surface: '#1E293B',
      primary: '#F8FAFC',
      accent: '#3B82F6',
      income: '#34D399',
      expense: '#F87171',
      text: '#F1F5F9',
      textMuted: '#94A3B8',
      border: '#334155',
      isDark: true,
    },
  },
  themeSakura: {
    id: 'themeSakura',
    filename: 'theme-sakura.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'theme',
    label: { zh: '櫻花粉 (Sakura)', en: 'Sakura' },
    description: {
      zh: '輕盈柔和的粉櫻色系，並自訂底部五瓣櫻花 SVG 記帳按鈕。',
      en: 'Soft cherry-blossom palette paired with a custom five-petal SVG action icon.',
    },
    captureHint: { zh: '櫻花粉主題首頁截圖', en: 'Sakura theme home screen' },
    palette: {
      bg: '#FFF0F5',
      surface: '#FFFFFF',
      primary: '#D53F8C',
      accent: '#FFB6C1',
      income: '#489B7E',
      expense: '#D53F8C',
      text: '#4A2538',
      textMuted: '#9B6B82',
      border: '#F7D6E4',
      isDark: false,
    },
  },
  themeOcean: {
    id: 'themeOcean',
    filename: 'theme-ocean.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'theme',
    label: { zh: '深海湛藍 (Ocean Blue)', en: 'Ocean Blue' },
    description: {
      zh: '沉穩理性、清晰俐落的海洋深藍色系，適合專注檢視理財數據。',
      en: 'Crisp, focused deep-ocean blues designed for calm analytical reviews.',
    },
    captureHint: { zh: '深海湛藍主題首頁截圖', en: 'Ocean Blue theme home screen' },
    palette: {
      bg: '#EBF8FF',
      surface: '#FFFFFF',
      primary: '#2B6CB0',
      accent: '#4299E1',
      income: '#2F855A',
      expense: '#C53030',
      text: '#1A365D',
      textMuted: '#4A6FA5',
      border: '#BEE3F8',
      isDark: false,
    },
  },
  themeCyberpunk: {
    id: 'themeCyberpunk',
    filename: 'theme-cyberpunk.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'theme',
    label: { zh: '賽博龐克 (Cyberpunk)', en: 'Cyberpunk' },
    description: {
      zh: '霓虹黃、洋紅與青藍高對比交錯，帶來鮮明的未來科技視覺。',
      en: 'High-contrast neon yellow, magenta, and cyan inspired by futuristic interfaces.',
    },
    captureHint: { zh: '賽博龐克主題首頁截圖', en: 'Cyberpunk theme home screen' },
    palette: {
      bg: '#0D0D19',
      surface: '#1A1A2E',
      primary: '#FCE205',
      accent: '#FF003C',
      income: '#00F0FF',
      expense: '#FF003C',
      text: '#F8FAFC',
      textMuted: '#A5B4FC',
      border: '#2D2D4F',
      isDark: true,
    },
  },
  themeTwilight: {
    id: 'themeTwilight',
    filename: 'theme-twilight.png',
    recommendedSize: '1080 × 2400 (9:20)',
    mockupStyle: 'theme',
    label: { zh: '暮紫薄紅 (Twilight)', en: 'Twilight' },
    description: {
      zh: '黃昏時分的紫粉柔光質感，在柔美與清晰閱讀之間取得優雅平衡。',
      en: 'Dusk lavender and soft rose tones balanced for gentle, legible contrast.',
    },
    captureHint: { zh: '暮紫薄紅主題首頁截圖', en: 'Twilight theme home screen' },
    palette: {
      bg: '#F3EEF8',
      surface: '#FFFFFF',
      primary: '#7C5CBF',
      accent: '#C8A8E8',
      income: '#4F8F80',
      expense: '#B85C7A',
      text: '#34254E',
      textMuted: '#786996',
      border: '#E3D7F2',
      isDark: false,
    },
  },
};

export const themeSlotIds: ScreenshotSlotId[] = [
  'themeLight',
  'themeDark',
  'themeSakura',
  'themeOcean',
  'themeCyberpunk',
  'themeTwilight',
];
