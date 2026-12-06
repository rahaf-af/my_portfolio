import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../../../../shared/i18n/languages';
import { useLanguage } from '../../../../shared/i18n/useLanguage';
import { cx } from '../../../../shared/lib/cx';
import styles from './LanguageSwitcher.module.css';

/** «ع ◯ EN»: one switch, built like the theme switch next to it.
 *  The knob carries the current language and slides across; the other one waits on the free side. */
export function LanguageSwitcher() {
    const { t } = useTranslation();
    const { language, setLanguage } = useLanguage();
    const isEn = language === 'en';
    const label = t('header.switchLanguage');

    return (
        <button
            type="button"
            className={cx(styles.switch, isEn && styles.en)}
            onClick={() => setLanguage(isEn ? 'ar' : 'en')}
            aria-label={label}
            title={label}
        >
            {/* the glow of the track: it drifts to the free side, where the other language waits */}
            <span className={styles.glow} aria-hidden="true" />

            {/* the language you can switch to, waiting on the free side */}
            <span className={cx(styles.label, styles.toEn)} lang="en" aria-hidden="true">
                {LANGUAGES.en.short}
            </span>
            <span className={cx(styles.label, styles.toAr)} lang="ar" aria-hidden="true">
                {LANGUAGES.ar.short}
            </span>

            <span className={styles.halo} aria-hidden="true" />
            <span className={styles.knob} aria-hidden="true">
                <b lang="ar">{LANGUAGES.ar.short}</b>
                <b lang="en">{LANGUAGES.en.short}</b>
            </span>
        </button>
    );
}
