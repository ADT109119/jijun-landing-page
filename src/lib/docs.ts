import { getCollection, type CollectionEntry } from 'astro:content';
import { getLocalizedDocPath, type Locale } from '../config/site';

export type DocCategoryKey = 'guide' | 'self-host' | 'developers' | 'support';
export type DocEntry = CollectionEntry<'docs'>;

export interface DocCategoryMeta {
  key: DocCategoryKey;
  label: { zh: string; en: string };
  description: { zh: string; en: string };
}

export const DOC_CATEGORIES: DocCategoryMeta[] = [
  {
    key: 'guide',
    label: { zh: '使用指南', en: 'User Guide' },
    description: {
      zh: '快速上手 PWA 與 Android 版、核心記帳功能與雲端／本機備份。',
      en: 'Quick start for Web PWA & Android, core features, and backup & sync.',
    },
  },
  {
    key: 'self-host',
    label: { zh: '部署與自架', en: 'Self-Hosting' },
    description: {
      zh: '透過 Docker 或 Node.js 部署前後端一體同步伺服器與 SQLite 維運。',
      en: 'Deploy your own all-in-one Docker or Node.js sync server with SQLite.',
    },
  },
  {
    key: 'developers',
    label: { zh: '開發者擴充', en: 'Developers' },
    description: {
      zh: '自訂 JSON 外觀主題與沙箱擴充外掛 API 完整參考手冊。',
      en: 'Build custom JSON visual themes and sandboxed JavaScript plugins.',
    },
  },
  {
    key: 'support',
    label: { zh: '支援與排解', en: 'Support' },
    description: {
      zh: '資料遷移、端側 AI 快取、CORS 與常見同步問題排除清單。',
      en: 'Data migration, offline AI cache, CORS, and troubleshooting checklists.',
    },
  },
];

export function getCategoryLabel(key: DocCategoryKey, locale: Locale): string {
  const found = DOC_CATEGORIES.find((c) => c.key === key);
  if (!found) return key;
  return locale === 'zh-TW' ? found.label.zh : found.label.en;
}

export async function getDocsForLocale(locale: Locale): Promise<DocEntry[]> {
  const entries = await getCollection('docs', ({ data }) => data.locale === locale);
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getGroupedDocs(locale: Locale) {
  const docs = await getDocsForLocale(locale);
  return DOC_CATEGORIES.map((category) => ({
    ...category,
    title: locale === 'zh-TW' ? category.label.zh : category.label.en,
    desc: locale === 'zh-TW' ? category.description.zh : category.description.en,
    items: docs.filter((doc) => doc.data.category === category.key),
  })).filter((group) => group.items.length > 0);
}

export function buildSearchIndex(docs: DocEntry[], locale: Locale) {
  return docs.map((doc) => ({
    slug: doc.data.docSlug,
    href: getLocalizedDocPath(locale, doc.data.docSlug),
    title: doc.data.title,
    description: doc.data.description,
    category: getCategoryLabel(doc.data.category, locale),
    keywords: doc.data.keywords.join(' '),
  }));
}

export function getPrevNextDocs(docs: DocEntry[], currentSlug: string) {
  const idx = docs.findIndex((d) => d.data.docSlug === currentSlug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? docs[idx - 1] : null,
    next: idx < docs.length - 1 ? docs[idx + 1] : null,
  };
}
