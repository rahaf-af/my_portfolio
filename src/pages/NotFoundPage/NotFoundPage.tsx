import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { OrbitScene } from '../../shared/components/OrbitScene/OrbitScene';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
    const { t } = useTranslation();

    return (
        <section className={styles.page}>
            <p className={styles.visuallyHidden}>{t('notFound.code')}</p>
            <OrbitScene text="404" />
            <h1 className={styles.title}>{t('notFound.title')}</h1>
            <p className={styles.text}>{t('notFound.text')}</p>
            <Link to="/" className={styles.back}>
                {t('notFound.back')}
                <ArrowLeft aria-hidden="true" className={styles.arrow} />
            </Link>
        </section>
    );
}
