import { ArrowLeft, RotateCw } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { CHUNK_ERROR, reloadOnce } from '../../shared/lib/reloadOnce';
import { OrbitScene } from '../../shared/components/OrbitScene/OrbitScene';
import { NotFoundPage } from '../NotFoundPage/NotFoundPage';
import styles from '../NotFoundPage/NotFoundPage.module.css';

const messageOf = (error: unknown) =>
    isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : error instanceof Error ? error.message : String(error);

/** Shown instead of React Router's plain «Unexpected Application Error!»:
 *  same look as the 404 page, a way back, and the error itself in small print (handy for a screenshot). */
export function RouteErrorPage() {
    const error = useRouteError();
    const { t } = useTranslation();
    const message = messageOf(error);
    const stale = CHUNK_ERROR.test(message);

    // an old tab after a new deploy: reload once and the page opens normally
    useEffect(() => {
        if (stale) reloadOnce();
    }, [stale]);

    if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />;

    return (
        <section className={styles.page} role="alert">
            <OrbitScene core={stale ? '↻' : ':('} fast={stale} />
            <h1 className={styles.title}>{t(stale ? 'error.updatedTitle' : 'error.title')}</h1>
            <p className={styles.text}>{t(stale ? 'error.updatedText' : 'error.text')}</p>
            <div className={styles.actions}>
                <button type="button" className={styles.back} onClick={() => window.location.reload()}>
                    <RotateCw aria-hidden="true" className={styles.icon} />
                    {t('error.reload')}
                </button>
                <Link to="/" className={styles.ghost}>
                    {t('notFound.back')}
                    <ArrowLeft aria-hidden="true" className={styles.arrow} />
                </Link>
            </div>
            <code className={styles.detail} dir="ltr">
                {message}
            </code>
        </section>
    );
}
