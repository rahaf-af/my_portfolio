import { useCycle } from '../../hooks/useCycle';
import styles from './demos.module.css';

const GAPS = [16, 24, 8, 32, 16];

/** Two blocks and the gap between them, measured like in a design tool. */
export function DetailsDemo({ active }: { active: boolean }) {
    const gap = GAPS[useCycle(GAPS.length, 1600, active)];

    return (
        <div className={styles.spacing} aria-hidden="true">
            <i />
            <span className={styles.gap} style={{ width: gap }}>
                <b>{gap}px</b>
            </span>
            <i />
        </div>
    );
}
