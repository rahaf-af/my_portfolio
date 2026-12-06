import type { Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import type { Trait, TraitKey } from '../../data/traits';
import styles from './TraitCard.module.css';

interface TraitCardProps {
    trait: Trait;
    active: boolean;
    /** only one card's demo runs at a time, so the section stays calm */
    playing: boolean;
    onActivate: (key: TraitKey | null) => void;
    ref?: Ref<HTMLElement>;
}

/** One living card: a small demo (running only on its turn), then its title and text. */
export function TraitCard({ trait, active, playing, onActivate, ref: outer }: TraitCardProps) {
    const { t } = useTranslation('about');
    const { Demo } = trait;

    return (
        <article
            ref={outer}
            className={cx(styles.card, active && styles.on)}
            onMouseEnter={() => onActivate(trait.key)}
            onMouseLeave={() => onActivate(null)}
        >
            <div className={styles.viz}>
                <Demo active={playing} />
            </div>
            <h3>{t(`cards.${trait.id}.title`)}</h3>
            <p>{t(`cards.${trait.id}.text`)}</p>
        </article>
    );
}
