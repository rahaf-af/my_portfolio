export const LANGUAGES = {
    ar: { dir: 'rtl', label: 'العربية', short: 'ع' },
    en: { dir: 'ltr', label: 'English', short: 'EN' },
} as const;

export type Language = keyof typeof LANGUAGES;

export const DEFAULT_LANGUAGE: Language = 'ar';
export const LANGUAGE_STORAGE_KEY = 'lang';

export function isLanguage(value: unknown): value is Language {
    return typeof value === 'string' && value in LANGUAGES;
}
