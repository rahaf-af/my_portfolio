import type { CSSProperties } from 'react';
import { useCycle } from '../../hooks/useCycle';
import styles from './demos.module.css';

const SIZES = [
    { width: '100%', columns: 3, radius: 10, label: 'desktop · 1440px' },
    { width: '66%', columns: 2, radius: 12, label: 'tablet · 820px' },
    { width: '22%', columns: 1, radius: 14, label: 'mobile · 390px' },
];

/** A tiny layout that reflows from desktop to tablet to phone. */
export function ScreensDemo({ active }: { active: boolean }) {
    const size = SIZES[useCycle(SIZES.length, 2000, active)];
    const style = { '--w': size.width, '--c': size.columns, '--rr': `${size.radius}px` } as CSSProperties;

    return (
        <div className={styles.screens} aria-hidden="true">
            <div className={styles.screen} style={style}>
                {Array.from({ length: 10 }, (_, i) => (
                    <i key={i} />
                ))}
            </div>
            <b className={styles.caption}>{size.label}</b>
        </div>
    );
}
