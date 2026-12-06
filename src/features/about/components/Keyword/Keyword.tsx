import type { ReactNode } from 'react';
import { cx } from '../../../../shared/lib/cx';
import type { TraitKey } from '../../data/traits';
import styles from './Keyword.module.css';

interface KeywordProps {
    k: TraitKey;
    active: boolean;
    onActivate: (key: TraitKey | null) => void;
    onJump: (key: TraitKey) => void;
    children?: ReactNode;
}

/** A highlighted word in the story. Hover / focus lights its card; click scrolls to it.
 *  It is a span with a button role (not a <button>) so the line can wrap naturally around it
 *  and punctuation stays on the same line. */
export function Keyword({ k, active, onActivate, onJump, children }: KeywordProps) {
    return (
        <span
            role="button"
            tabIndex={0}
            className={cx(styles.kw, active && styles.on)}
            onMouseEnter={() => onActivate(k)}
            onMouseLeave={() => onActivate(null)}
            onFocus={() => onActivate(k)}
            onBlur={() => onActivate(null)}
            onClick={() => onJump(k)}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onJump(k);
                }
            }}
        >
            {children}
        </span>
    );
}
