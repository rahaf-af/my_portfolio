import type { Ref } from 'react';
import { CompassDial } from './CompassDial';
import styles from './Compass.module.css';

interface CompassProps {
    needleRef: Ref<SVGGElement>;
    label: string;
    ariaLabel: string;
    onClick: () => void;
}

/** Big screens: the compass rides beside the map while you scroll. Click = next stop. */
export function Compass({ needleRef, label, ariaLabel, onClick }: CompassProps) {
    return (
        <div className={styles.wrap}>
            <button type="button" className={styles.compass} onClick={onClick} aria-label={ariaLabel}>
                <CompassDial needleRef={needleRef} className={styles.dial} />
                <span className={styles.label}>{label}</span>
            </button>
        </div>
    );
}
