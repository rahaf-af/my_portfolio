import type { Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from '../../../../shared/hooks/useInView';
import { useMediaQuery } from '../../../../shared/hooks/useMediaQuery';
import { cx } from '../../../../shared/lib/cx';
import type { Trait, TraitKey } from '../../data/traits';
import styles from './TraitCard.module.css';

interface TraitCardProps {
    trait: Trait;
    active: boolean;
    /** wide screens: only one card's demo runs at a time (they take turns), so the section stays calm */
    playing: boolean;
    onActivate: (key: TraitKey | null) => void;
    ref?: Ref<HTMLElement>;
}

/** One living card: a small demo, then its title and text.
 *  Wide screens: the demo runs on its turn. Phones and tablets (cards one under another):
 *  it starts by itself as soon as the card is scrolled into view. */
export function TraitCard({ trait, active, playing, onActivate, ref: outer }: TraitCardProps) {
    const { t } = useTranslation('about');
    const { Demo } = trait;
    const stacked = useMediaQuery('(max-width: 1100px)');
    const { ref: viewRef, inView } = useInView<HTMLElement>({ once: false, threshold: 0.5, rootMargin: '0px' });

    const setRefs = (el: HTMLElement | null) => {
        viewRef.current = el;
        if (typeof outer === 'function') outer(el);
        else if (outer) outer.current = el;
    };

    return (
        <article
            ref={setRefs}
            className={cx(styles.card, active && styles.on)}
            onMouseEnter={() => onActivate(trait.key)}
            onMouseLeave={() => onActivate(null)}
        >
            <div className={styles.viz}>
                <Demo active={stacked ? inView || active : playing} />
            </div>
            <h3>{t(`cards.${trait.id}.title`)}</h3>
            <p>{t(`cards.${trait.id}.text`)}</p>
        </article>
    );
}
