import type { CSSProperties } from 'react';
import { Butterfly } from '../Butterfly/Butterfly';
import styles from './OrbitScene.module.css';

interface OrbitSceneProps {
    /** the big text in the middle («404»); without it, the butterfly itself is the picture */
    text?: string;
}

/** [x %, y %, size px] */
const STARS = [
    [6, 20, 4],
    [14, 72, 3],
    [20, 40, 2],
    [28, 8, 3],
    [34, 88, 2],
    [42, 22, 2],
    [50, 4, 4],
    [58, 94, 3],
    [64, 16, 2],
    [70, 78, 2],
    [78, 10, 4],
    [84, 52, 2],
    [90, 28, 3],
    [94, 70, 4],
    [10, 52, 2],
    [46, 70, 2],
    [74, 44, 2],
    [2, 86, 3],
];

/** The picture on the 404 and error pages, under soft twinkling stars:
 *  404: the big number with the butterfly resting on its outer top corner.
 *  error: the butterfly alone, big, flapping its wings. */
export function OrbitScene({ text }: OrbitSceneProps) {
    return (
        <div className={styles.scene} dir="ltr" aria-hidden="true">
            {STARS.map(([x, y, size], i) => (
                <i key={i} className={styles.star} style={{ left: `${x}%`, top: `${y}%`, '--s': `${size}px`, animationDelay: `${(i * 0.37) % 3}s` } as CSSProperties} />
            ))}
            {text ? (
                <span className={styles.word}>
                    <span className={styles.text}>{text}</span>
                    {/* resting on the outer top corner of the last character, flapping in place */}
                    <span className={styles.flyer}>
                        <Butterfly className={styles.butterfly} />
                    </span>
                </span>
            ) : (
                <span className={styles.solo}>
                    <Butterfly className={styles.butterfly} />
                </span>
            )}
        </div>
    );
}
