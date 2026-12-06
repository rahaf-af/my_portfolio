import { SquareTerminal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import styles from './LaunchPad.module.css';

export type PadPhase = 'idle' | 'charge' | 'burst' | 'gone';

/** The launch button: a glowing core with planets on three orbits.
 *  charge: the orbits spin faster and pull in · burst: a ring of light spreads out and the pad fades away. */
export function LaunchPad({ phase, onLaunch }: { phase: PadPhase; onLaunch: () => void }) {
    const { t } = useTranslation('contact');

    return (
        <div className={cx(styles.pad, styles[phase])}>
            <button type="button" className={styles.launch} onClick={onLaunch} aria-label={t('launch.aria')} disabled={phase !== 'idle'}>
                <span className={styles.halo} aria-hidden="true" />
                <span className={cx(styles.orbit, styles.o1)} aria-hidden="true">
                    <i />
                    <i className={styles.moon} />
                </span>
                <span className={cx(styles.orbit, styles.o2)} aria-hidden="true">
                    <i />
                </span>
                <span className={cx(styles.orbit, styles.o3)} aria-hidden="true">
                    <i />
                    <i className={styles.moon} />
                </span>
                <span className={styles.ring} aria-hidden="true" />
                <span className={styles.core}>
                    <SquareTerminal aria-hidden="true" />
                    <b>{t('launch.label')}</b>
                </span>
                <span className={styles.wave} aria-hidden="true" />
            </button>
            <span className={styles.hint}>npm run deploy</span>
        </div>
    );
}
