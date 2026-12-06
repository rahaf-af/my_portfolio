import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../../../shared/hooks/useReducedMotion';
import { cx } from '../../../../shared/lib/cx';
import styles from './demos.module.css';

const CELLS = 98;

/** Same pseudo-random pattern on every visit, like a contribution graph. */
const LEVELS = Array.from({ length: CELLS }, (_, i) => {
    const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    return r < 0.25 ? 0 : r < 0.55 ? 1 : r < 0.85 ? 2 : 3;
});

/** A contribution graph that fills up the first time it is seen. */
export function LearningDemo({ active }: { active: boolean }) {
    const reduce = useReducedMotion();
    const [filled, setFilled] = useState(0);

    useEffect(() => {
        if (!active || filled >= CELLS) return;
        if (reduce) {
            setFilled(CELLS);
            return;
        }
        const timer = window.setTimeout(() => setFilled((n) => Math.min(CELLS, n + 3)), 18);
        return () => window.clearTimeout(timer);
    }, [active, filled, reduce]);

    return (
        <div className={styles.contrib} aria-hidden="true">
            {LEVELS.map((level, i) => (
                <i key={i} className={cx(i < filled && level > 0 && styles[`l${level}`])} />
            ))}
        </div>
    );
}
