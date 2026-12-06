import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer/Footer';
import { Header } from './components/Header/Header';

/** Shell shared by every page: header + the page content. */
export function AppLayout() {
    const { t, i18n } = useTranslation();
    const { pathname } = useLocation();

    // keep the browser tab title and the meta description in the active language
    // (a project page sets its own title)
    useEffect(() => {
        if (!pathname.startsWith('/projects/')) document.title = t('meta.title');
        document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
    }, [t, i18n.language, pathname]);

    return (
        <>
            <Header />
            <main id="main">
                <Outlet />
            </main>
            <Footer />
        </>
    );
}
