import type { ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Butterfly } from '../Butterfly/Butterfly';
import styles from './OrbitScene.module.css';

interface OrbitSceneProps {
    /** what sits in the middle of the orbit: «:(» or «↻»; leave it empty for the 404 «0» */
    core?: ReactNode;
    /** 404: the orbit becomes the «0» between two «4» */
    digits?: boolean;
    /** the butterfly flies faster (the site is reloading) */
    fast?: boolean;
}

const STARS = [
    [8, 18],
    [22, 70],
    [40, 8],
    [62, 86],
    [78, 14],
    [92, 60],
    [52, 40],
    [14, 46],
    [86, 34],
];

/** The picture on the 404 and error pages: the butterfly flying around an orbit, under soft twinkling stars. */
export function OrbitScene({ core, digits = false, fast = false }: OrbitSceneProps) {
    const orbit = (
        <span className={cx(styles.orbit, fast && styles.fast)}>
            <span className={styles.ring} aria-hidden="true" />
            <span className={styles.inner} aria-hidden="true" />
            {core !== undefined && <span className={styles.core}>{core}</span>}
            <span className={styles.path} aria-hidden="true">
                <span className={styles.flyer}>
                    <Butterfly className={styles.butterfly} />
                </span>
            </span>
        </span>
    );

    return (
        <div className={styles.scene} dir="ltr" aria-hidden="true">
            {STARS.map(([x, y], i) => (
                <i key={i} className={styles.star} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.45}s` }} />
            ))}
            {digits ? (
                <span className={styles.digits}>
                    <b>4</b>
                    {orbit}
                    <b>4</b>
                </span>
            ) : (
                orbit
            )}
        </div>
    );
}
