/* Every section has its own translation file (namespace) in both languages.
   Adding a section = add `<name>.json` to ar/ and en/, then register it here. */
import arAbout from './locales/ar/about.json';
import arCommon from './locales/ar/common.json';
import arHero from './locales/ar/hero.json';
import enAbout from './locales/en/about.json';
import enCommon from './locales/en/common.json';
import enHero from './locales/en/hero.json';

export const resources = {
    ar: { common: arCommon, hero: arHero, about: arAbout },
    en: { common: enCommon, hero: enHero, about: enAbout },
} as const;

export const NAMESPACES = ['common', 'hero', 'about'] as const;
export const DEFAULT_NAMESPACE = 'common';
