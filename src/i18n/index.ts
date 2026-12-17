import type { Locale } from '../config/site';
import type { SiteDictionary } from './types';
import { zhTW } from './zh-TW';
import { en } from './en';

export const dictionaries: Record<Locale, SiteDictionary> = {
  'zh-TW': zhTW,
  en,
};

export function getDictionary(locale: Locale): SiteDictionary {
  return dictionaries[locale];
}
