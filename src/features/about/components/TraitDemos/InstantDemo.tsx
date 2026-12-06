import { useState, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './demos.module.css';

/** Drag the slider and the shape updates right away. */
export function InstantDemo(_: { active: boolean }) {
    const { t } = useTranslation('about');
    const [radius, setRadius] = useState(12);

    return (
        <div className={styles.instant}>
            <div className={styles.shape} style={{ '--r': `${radius}px` } as CSSProperties} aria-hidden="true" />
            <input
                type="range"
                min={0}
                max={42}
                value={radius}
                onChange={(event) => setRadius(Number(event.target.value))}
                aria-label={t('cards.instant.slider')}
            />
            <b className={styles.caption}>border-radius: {radius}px</b>
        </div>
    );
}
