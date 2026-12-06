import { cx } from '../../../../shared/lib/cx';
import { BUILD_LOG } from '../../data/contact';
import styles from './DeployTerminal.module.css';

export type DeployPhase = 'typing' | 'building' | 'done';

export const DEPLOY_COMMAND = 'npm run deploy';

interface DeployTerminalProps {
    phase: DeployPhase;
    /** how much of the command has been typed */
    typed: string;
    /** how many build lines are printed */
    lines: number;
}

/** A small terminal, shown after the launch: the command types itself,
 *  then the build log prints line by line (the contact card appears below it). */
export function DeployTerminal({ phase, typed, lines }: DeployTerminalProps) {
    return (
        <div className={cx(styles.terminal, styles[phase])}>
            <div className={styles.bar} aria-hidden="true">
                <i />
                <i />
                <i />
                <span>~/rahaf · zsh</span>
            </div>

            <div className={styles.body} aria-hidden="true">
                <div className={styles.prompt}>
                    <span className={styles.path}>~/rahaf</span>
                    <b>$</b>
                    <span>{typed}</span>
                    {phase !== 'done' && <i className={styles.caret} />}
                </div>
                {BUILD_LOG.slice(0, lines).map((line) => (
                    <div key={line} className={styles.line}>
                        {line} <b>✓</b>
                    </div>
                ))}
            </div>
        </div>
    );
}
