import { createContext } from 'react';

export type Theme = 'dark' | 'light';

export interface ThemeContextValue {
    theme: Theme;
    setTheme: (theme: Theme, origin?: Element | null) => void;
    toggleTheme: (origin?: Element | null) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export const THEME_STORAGE_KEY = 'theme';

/** the browser bar color on phones (<meta name="theme-color">), same as --bg */
export const THEME_COLORS: Record<Theme, string> = { dark: '#0f0c14', light: '#faf8fc' };
