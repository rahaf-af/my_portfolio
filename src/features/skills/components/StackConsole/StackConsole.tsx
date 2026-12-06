import { Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import { SKILL_LAYERS } from '../../data/skills';
import type { ConsoleLine } from '../../hooks/useStackConsole';
import styles from './StackConsole.module.css';

interface StackConsoleProps {
    lines: ConsoleLine[];
    running: boolean;
    ranOnce: boolean;
    onRun: () => void;
    onClear: () => void;
}

/** The strip under the cards: the "send a request" button and the live log of everything. */
export function StackConsole({ lines, running, ranOnce, onRun, onClear }: StackConsoleProps) {
    const { t } = useTranslation('skills');

    return (
        <div className={styles.console}>
            <div className={styles.head}>
                <button type="button" className={styles.run} onClick={onRun} disabled={running}>
                    <span className={cx(styles.play, running && styles.busy)}>
                        <Play aria-hidden="true" />
                    </span>
                    {running ? t('run.running') : ranOnce ? t('run.again') : t('run.start')}
                </button>
                <span className={styles.hint}>{t('run.hint')}</span>
                <span className={styles.term}>
                    <i />
                    console
                    <button type="button" onClick={onClear}>
                        {t('console.clear')}
                    </button>
                </span>
            </div>
            <div className={styles.log} aria-live="polite">
                {lines.length === 0 && (
                    <div>
                        <i>$</i>
                        <span>{t('console.ready')}</span>
                    </div>
                )}
                {lines.map((line) => (
                    <div key={line.id}>
                        <i>+{line.time}s</i>
                        {line.layer >= 0 ? (
                            <>
                                <b style={{ color: SKILL_LAYERS[line.layer].accent }}>{SKILL_LAYERS[line.layer].tag}</b>
                                <span>{line.text}</span>
                            </>
                        ) : (
                            <span className={styles.end}>{line.text}</span>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
