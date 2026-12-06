import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { nextRender, withViewTransition } from '../lib/viewTransition';
import { THEME_COLORS, THEME_STORAGE_KEY, ThemeContext, type Theme } from './themeContext';

/** index.html applies the theme before first paint (light unless the visitor chose dark); we start from that. */
function readInitialTheme(): Theme {
    return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}

function applyTheme(theme: Theme) {
    document.documentElement.classList.toggle('light', theme === 'light');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>(readInitialTheme);

    /** `origin`: the element the new colors spread from (the switch) */
    const setTheme = useCallback((next: Theme, origin?: Element | null) => {
        // remembered only when the visitor actually chooses, so the default stays light for everyone else
        try {
            localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
            /* private mode: the choice just will not be remembered */
        }
        withViewTransition(
            async () => {
                applyTheme(next);
                setThemeState(next);
                await nextRender(); // the switch itself has moved before the new page is captured
            },
            { kind: 'theme', origin: origin ?? document.querySelector('header button[role="switch"]') },
        );
    }, []);

    const toggleTheme = useCallback(
        (origin?: Element | null) => {
            setTheme(document.documentElement.classList.contains('light') ? 'dark' : 'light', origin);
        },
        [setTheme],
    );

    const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
