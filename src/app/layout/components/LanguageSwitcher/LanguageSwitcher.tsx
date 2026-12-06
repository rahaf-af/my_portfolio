import { useTranslation } from 'react-i18next';
import { LANGUAGES, type Language } from '../../../../shared/i18n/languages';
import { useLanguage } from '../../../../shared/i18n/useLanguage';
import { cx } from '../../../../shared/lib/cx';
import styles from './LanguageSwitcher.module.css';

const ORDER: Language[] = ['ar', 'en'];

/** Segmented pill «ع | EN»: a purple thumb slides under the active language. */
export function LanguageSwitcher() {
    const { t } = useTranslation();
    const { language, setLanguage } = useLanguage();

    return (
        <div className={cx(styles.switch, language === 'en' && styles.en)} role="group" aria-label={t('header.switchLanguage')}>
            <span className={styles.thumb} aria-hidden="true" />
            {ORDER.map((lang) => (
                <button
                    key={lang}
                    type="button"
                    lang={lang}
                    className={cx(styles.option, language === lang && styles.active)}
                    aria-pressed={language === lang}
                    aria-label={LANGUAGES[lang].label}
                    onClick={() => language !== lang && setLanguage(lang)}
                >
                    {LANGUAGES[lang].short}
                </button>
            ))}
        </div>
    );
}
