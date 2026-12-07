import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';

import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/600.css';
import './shared/styles/global.css';

import './shared/i18n';
import { AppProviders } from './app/providers/AppProviders';
import { router } from './app/router';
import { hideSplash } from './app/splash/hideSplash';
import { reloadOnce } from './shared/lib/reloadOnce';

// a file from an older deploy is gone: reload once to get the new ones
window.addEventListener('vite:preloadError', (event) => {
    if (reloadOnce()) event.preventDefault();
});

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AppProviders>
            <RouterProvider router={router} />
        </AppProviders>
    </StrictMode>,
);

hideSplash();
