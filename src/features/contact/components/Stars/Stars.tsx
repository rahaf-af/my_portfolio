import type { CSSProperties } from 'react';
import styles from './Stars.module.css';

/** same "random" sky on every visit (a tiny hash, no Math.random) */
const rand = (i: number, n: number) => Math.abs(Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1;

const STARS = Array.from({ length: 46 }, (_, i) => ({
    left: `${(rand(i, 1) * 100).toFixed(1)}%`,
    top: `${(rand(i, 2) * 100).toFixed(1)}%`,
    '--s': `${(1 + rand(i, 3) * 2.2).toFixed(1)}px`,
    '--d': `${(2 + rand(i, 4) * 4).toFixed(1)}s`,
    '--dl': `${(-rand(i, 5) * 5).toFixed(1)}s`,
}));

/** A quiet starfield behind the launch pad. */
export function Stars() {
    return (
        <div className={styles.stars} aria-hidden="true">
            {STARS.map((style, i) => (
                <i key={i} style={style as CSSProperties} />
            ))}
        </div>
    );
}
