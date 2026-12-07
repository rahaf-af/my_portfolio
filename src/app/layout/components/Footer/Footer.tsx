import { useTranslation } from 'react-i18next';
import { Butterfly } from '../../../../shared/components/Butterfly/Butterfly';
import { useLanguage } from '../../../../shared/i18n/useLanguage';
import { formatNumber } from '../../../../shared/lib/format';
import styles from './Footer.module.css';

/** The last line of every page: the little butterfly, the year (it updates itself) and «exit 0». */
export function Footer() {
    const { t } = useTranslation();
    const { language } = useLanguage();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <span className={styles.line}>
                    <Butterfly className={styles.butterfly} />
                    {t('footer.text', { year: formatNumber(new Date().getFullYear(), language) })}
                </span>
                <span className={styles.exit}>exit 0</span>
            </div>
        </footer>
    );
}
