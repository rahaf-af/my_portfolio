import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import { useTheme } from '../../../../shared/theme/useTheme';
import styles from './ThemeToggle.module.css';

/** Day / night switch: the knob slides across a sky that turns from night (stars) to day. */
export function ThemeToggle() {
    const { t } = useTranslation();
    const { theme, toggleTheme } = useTheme();
    const isLight = theme === 'light';
    const label = isLight ? t('header.toDark') : t('header.toLight');

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isLight}
            className={cx(styles.toggle, isLight && styles.light)}
            onClick={toggleTheme}
            aria-label={label}
            title={label}
        >
            <span className={styles.stars} aria-hidden="true">
                <i />
                <i />
                <i />
            </span>
            <span className={styles.knob} aria-hidden="true">
                <Moon className={styles.moon} />
                <Sun className={styles.sun} />
            </span>
        </button>
    );
}
