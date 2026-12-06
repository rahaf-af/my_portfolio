import type { CSSProperties } from 'react';
import { TAG_ICONS } from '../../data/projects';
import styles from './TechTag.module.css';

/** A technology name with its logo in its brand color (when it has one).
 *  `tone`: on the project cards or on the page. */
export function TechTag({ name, tone = 'page' }: { name: string; tone?: 'card' | 'page' }) {
    const logo = TAG_ICONS[name];
    const Icon = logo?.icon;
    return (
        <span className={tone === 'card' ? styles.card : styles.page} style={logo ? ({ '--c': logo.color } as CSSProperties) : undefined}>
            {Icon && <Icon aria-hidden="true" />}
            {name}
        </span>
    );
}
