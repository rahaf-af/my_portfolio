import type { CSSProperties, ReactNode, Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../../../shared/i18n/useLanguage';
import { cx } from '../../../../shared/lib/cx';
import { formatNumber } from '../../../../shared/lib/format';
import type { SkillLayer } from '../../data/skills';
import { SkillChip } from '../SkillChip/SkillChip';
import styles from './LayerCard.module.css';

export type CardState = 'idle' | 'active' | 'done' | 'dimmed';

interface LayerCardProps {
    layer: SkillLayer;
    state: CardState;
    /** the icon tile: the light that runs the stack flies from icon to icon */
    iconRef?: Ref<HTMLSpanElement>;
    cardRef?: Ref<HTMLElement>;
    /** the live demo */
    children: ReactNode;
}

/** One layer of the stack: its name, a little window with a live demo, and its skills. */
export function LayerCard({ layer, state, iconRef, cardRef, children }: LayerCardProps) {
    const { t } = useTranslation('skills');
    const { language } = useLanguage();
    const Icon = layer.icon;

    return (
        <article
            ref={cardRef}
            className={cx(styles.card, styles[layer.id], styles[state])}
            style={{ '--a': layer.accent } as CSSProperties}
        >
            <header className={styles.head}>
                <span ref={iconRef} className={styles.icon}>
                    <Icon aria-hidden="true" />
                </span>
                <span className={styles.titles}>
                    <h3>{t(`layers.${layer.id}.name`)}</h3>
                    <small>{t(`layers.${layer.id}.sub`)}</small>
                </span>
                <em>{formatNumber(layer.skills.length, language)}</em>
            </header>

            <div className={styles.window}>
                <div className={styles.bar} aria-hidden="true">
                    <span>{layer.window}</span>
                    <i />
                </div>
                <div className={styles.body}>{children}</div>
            </div>

            <ul className={styles.skills}>
                {layer.skills.map((skill) => (
                    <SkillChip key={skill.name} skill={skill} />
                ))}
            </ul>
        </article>
    );
}
