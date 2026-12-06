import { cx } from '../../../../shared/lib/cx';
import styles from './TypedCommand.module.css';

interface TypedCommandProps {
    typed: string;
    done: boolean;
}

/** `~ $ npx create-portfolio@v2 rahaf ✓ ready`: decorative, hidden from screen readers. */
export function TypedCommand({ typed, done }: TypedCommandProps) {
    return (
        <div className={cx(styles.cmd, done && styles.done)} aria-hidden="true">
            <span className={styles.prompt}>~ $</span>
            <span className={styles.text}>{typed}</span>
            <span className={styles.caret} />
            <span className={styles.ok}>✓ ready in 312ms</span>
        </div>
    );
}
