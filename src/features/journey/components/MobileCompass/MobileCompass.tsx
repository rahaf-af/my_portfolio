import type { Ref } from 'react';
import { CompassDial } from '../Compass/CompassDial';
import styles from './MobileCompass.module.css';

interface MobileCompassProps {
    ref?: Ref<HTMLButtonElement>;
    needleRef: Ref<SVGGElement>;
    label: string;
    ariaLabel: string;
    onClick: () => void;
}

/** Phones and tablets: a floating pill in the corner while the journey is on screen.
 *  The map shows / hides it and makes it bump at every new stop. */
export function MobileCompass({ ref, needleRef, label, ariaLabel, onClick }: MobileCompassProps) {
    return (
        <button ref={ref} type="button" className={styles.pill} onClick={onClick} aria-label={ariaLabel}>
            <CompassDial needleRef={needleRef} className={styles.dial} />
            <span aria-live="polite">{label}</span>
        </button>
    );
}

export const MOBILE_COMPASS = { on: styles.on, bump: styles.bump };
