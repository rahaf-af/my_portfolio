/* Every section has its own translation file (namespace) in both languages.
   Adding a section = add `<name>.json` to ar/ and en/, then register it here. */
import arCommon from './locales/ar/common.json';
import arHero from './locales/ar/hero.json';
import enCommon from './locales/en/common.json';
import enHero from './locales/en/hero.json';

export const resources = {
    ar: { common: arCommon, hero: arHero },
    en: { common: enCommon, hero: enHero },
} as const;

export const NAMESPACES = ['common', 'hero'] as const;
export const DEFAULT_NAMESPACE = 'common';
