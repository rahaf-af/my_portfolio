import { Rocket } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import styles from './LaunchPad.module.css';

export type LaunchPhase = 'idle' | 'go' | 'lift' | 'launched';

/** The launch button: three orbits around a glowing core with a rocket.
 *  go: the rocket shakes and fires · lift: it flies away · launched: the pad fades out. */
export function LaunchPad({ phase, onLaunch }: { phase: LaunchPhase; onLaunch: () => void }) {
    const { t } = useTranslation('contact');

    return (
        <div className={cx(styles.pad, styles[phase])}>
            <button type="button" className={styles.launch} onClick={onLaunch} aria-label={t('launch.aria')} disabled={phase !== 'idle'}>
                <span className={cx(styles.orbit, styles.o1)}>
                    <i />
                </span>
                <span className={cx(styles.orbit, styles.o2)}>
                    <i />
                </span>
                <span className={cx(styles.orbit, styles.o3)}>
                    <i />
                </span>
                <span className={styles.core}>
                    <span className={styles.rocket}>
                        <Rocket aria-hidden="true" />
                        <span className={styles.flame} />
                    </span>
                    <b className={styles.label}>{phase === 'idle' ? t('launch.label') : '🚀'}</b>
                </span>
            </button>
            <span className={styles.hint}>npm run deploy</span>
        </div>
    );
}
