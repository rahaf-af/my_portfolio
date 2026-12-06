import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet } from 'react-router-dom';
import { Header } from './components/Header/Header';

/** Shell shared by every page: header + the page content. */
export function AppLayout() {
    const { t, i18n } = useTranslation();

    // keep the browser tab title and the meta description in the active language
    useEffect(() => {
        document.title = t('meta.title');
        document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'));
    }, [t, i18n.language]);

    return (
        <>
            <Header />
            <main id="main">
                <Outlet />
            </main>
        </>
    );
}
