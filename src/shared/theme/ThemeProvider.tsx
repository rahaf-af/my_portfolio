import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { withViewTransition } from '../lib/viewTransition';
import { THEME_STORAGE_KEY, ThemeContext, type Theme } from './themeContext';

/** index.html applies the saved theme before first paint; we start from that state. */
function readInitialTheme(): Theme {
    return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}

function applyTheme(theme: Theme) {
    document.documentElement.classList.toggle('light', theme === 'light');
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>(readInitialTheme);

    useEffect(() => {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            /* private mode: the choice just will not be remembered */
        }
    }, [theme]);

    const setTheme = useCallback((next: Theme) => {
        withViewTransition(() => {
            applyTheme(next);
            setThemeState(next);
        });
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme(document.documentElement.classList.contains('light') ? 'dark' : 'light');
    }, [setTheme]);

    const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
