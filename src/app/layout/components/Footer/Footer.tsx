import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../../../shared/i18n/useLanguage';
import { formatNumber } from '../../../../shared/lib/format';
import styles from './Footer.module.css';

/** The last line of every page. The year updates itself. */
export function Footer() {
    const { t } = useTranslation();
    const { language } = useLanguage();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <span>{t('footer.text', { year: formatNumber(new Date().getFullYear(), language) })}</span>
                <span className={styles.exit}>exit 0</span>
            </div>
        </footer>
    );
}
