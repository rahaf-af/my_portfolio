import type { Language } from '../i18n/languages';

const LOCALE: Record<Language, string> = { ar: 'ar-SA', en: 'en-US' };

/** 2020 → «٢٠٢٠» in Arabic, «2020» in English (no thousands separator). */
export function formatNumber(value: number, language: Language): string {
    return new Intl.NumberFormat(LOCALE[language], { useGrouping: false }).format(value);
}

const MONTH = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' });
const MONTH_ONLY = new Intl.DateTimeFormat('en-US', { month: 'short' });

/** '2025-02' → Date (first of the month) */
export function parseMonth(value: string): Date {
    const [year, month] = value.split('-').map(Number);
    return new Date(year, month - 1, 1);
}

/** 'Sep 2020' */
export function formatMonth(value: string): string {
    return MONTH.format(parseMonth(value));
}

/** 'Sep 2020 → Nov 2024', or 'Feb → May 2025' when both are in the same year.
 *  Kept in English on purpose: it reads like a commit date in the git-style meta line. */
export function formatMonthRange(start: string, end: string): string {
    const a = parseMonth(start);
    const b = parseMonth(end);
    if (a.getFullYear() === b.getFullYear()) return `${MONTH_ONLY.format(a)} → ${MONTH.format(b)}`;
    return `${MONTH.format(a)} → ${MONTH.format(b)}`;
}

/** '2025-05' → «مايو ٢٠٢٥» / «May 2025»: in the reader's language (Gregorian calendar, local digits). */
export function formatMonthLong(value: string, language: Language): string {
    return new Intl.DateTimeFormat(`${LOCALE[language]}-u-ca-gregory`, { month: 'long', year: 'numeric' }).format(parseMonth(value));
}
