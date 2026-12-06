import { BUILD_LOG } from '../../data/contact';
import styles from './BuildLog.module.css';

/** The plain build log after lift-off: `count` lines are shown, each ending with ✓. */
export function BuildLog({ count }: { count: number }) {
    return (
        <div className={styles.log} aria-hidden="true">
            {BUILD_LOG.slice(0, count).map((line) => (
                <div key={line}>
                    {line} <b>✓</b>
                </div>
            ))}
        </div>
    );
}
