import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { LEVEL_KEY, type Skill } from '../../data/skills';
import styles from './SkillChip.module.css';

/** Logo + name + three dots for the level (the level name is read out for screen readers). */
export function SkillChip({ skill }: { skill: Skill }) {
    const { t } = useTranslation('skills');
    const Icon = skill.icon;
    const level = t(`levels.${LEVEL_KEY[skill.level]}`);

    return (
        <li className={styles.chip} style={{ '--c': skill.color } as CSSProperties} title={level}>
            <Icon aria-hidden="true" />
            {skill.name}
            <span className={styles.dots} aria-label={level} role="img">
                {[1, 2, 3].map((n) => (
                    <i key={n} className={n <= skill.level ? styles.on : undefined} />
                ))}
            </span>
        </li>
    );
}
