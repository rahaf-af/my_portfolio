import type { Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from '../../../../shared/hooks/useInView';
import { cx } from '../../../../shared/lib/cx';
import type { Trait, TraitKey } from '../../data/traits';
import styles from './TraitCard.module.css';

interface TraitCardProps {
    trait: Trait;
    index: number;
    active: boolean;
    onActivate: (key: TraitKey | null) => void;
    ref?: Ref<HTMLElement>;
}

/** One living card: a small demo that runs only while it is on screen, then its title and text. */
export function TraitCard({ trait, index, active, onActivate, ref: outer }: TraitCardProps) {
    const { t } = useTranslation('about');
    const { ref, inView } = useInView<HTMLDivElement>({ once: false, threshold: 0.2, rootMargin: '0px' });
    const { Demo } = trait;

    return (
        <article
            ref={outer}
            className={cx(styles.card, active && styles.on)}
            onMouseEnter={() => onActivate(trait.key)}
            onMouseLeave={() => onActivate(null)}
        >
            <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>
            <div ref={ref} className={styles.viz}>
                <Demo active={inView} />
            </div>
            <h3>{t(`cards.${trait.id}.title`)}</h3>
            <p>{t(`cards.${trait.id}.text`)}</p>
        </article>
    );
}
