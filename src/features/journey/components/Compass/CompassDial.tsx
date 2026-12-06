import type { Ref } from 'react';
import styles from './Compass.module.css';

interface CompassDialProps {
    /** the map rotates this group to point along the road */
    needleRef?: Ref<SVGGElement>;
    className?: string;
}

/** The compass face (shared by the desktop compass and the phone pill). */
export function CompassDial({ needleRef, className }: CompassDialProps) {
    return (
        <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
            <circle cx="32" cy="32" r="28" className={styles.outer} />
            <circle cx="32" cy="32" r="22" className={styles.face} />
            <g ref={needleRef} className={styles.needle}>
                <path d="M32 10 37 32 32 54 27 32Z" />
                <path className={styles.north} d="M32 10 37 32H27Z" />
            </g>
            <circle cx="32" cy="32" r="3" className={styles.hub} />
            <text x="32" y="7" textAnchor="middle" className={styles.n}>
                N
            </text>
        </svg>
    );
}
