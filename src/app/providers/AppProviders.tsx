import type { ReactNode } from 'react';
import { ThemeProvider } from '../../shared/theme/ThemeProvider';

/** Every app-wide provider lives here, so main.tsx stays short. */
export function AppProviders({ children }: { children: ReactNode }) {
    return <ThemeProvider>{children}</ThemeProvider>;
}
