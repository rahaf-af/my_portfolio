import { TAG_ICONS } from '../../data/projects';
import styles from './TechTag.module.css';

/** A technology name with its logo (when it has one). `tone`: on the dark cards or on the page. */
export function TechTag({ name, tone = 'page' }: { name: string; tone?: 'card' | 'page' }) {
    const Icon = TAG_ICONS[name];
    return (
        <span className={tone === 'card' ? styles.card : styles.page}>
            {Icon && <Icon aria-hidden="true" />}
            {name}
        </span>
    );
}
