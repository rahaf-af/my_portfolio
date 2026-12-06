import type { Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { formatMonthRange } from '../../../../shared/lib/format';
import { cx } from '../../../../shared/lib/cx';
import type { JourneyEntry } from '../../data/journey';
import styles from './JourneyCard.module.css';

interface JourneyCardProps {
    entry: JourneyEntry;
    index: number;
    ref?: Ref<HTMLElement>;
    onHover: (hovering: boolean) => void;
}

/** One stop: a git-style meta line, the title, the place and a short story. */
export function JourneyCard({ entry, index, ref, onHover }: JourneyCardProps) {
    const { t } = useTranslation('journey');

    return (
        <article
            ref={ref}
            className={styles.card}
            data-n={String(index + 1).padStart(2, '0')}
            onMouseEnter={() => onHover(true)}
            onMouseLeave={() => onHover(false)}
        >
            <div className={styles.meta}>
                <span className={styles.when}>{formatMonthRange(entry.start, entry.end)}</span>
                {entry.branch && <span className={cx(styles.ref, styles.branch)}>{entry.branch}</span>}
                {entry.ref && <span className={cx(styles.ref, entry.refType === 'tag' && styles.tag)}>{entry.ref}</span>}
                <span className={styles.hash}>{entry.hash}</span>
            </div>
            <h3>{t(`entries.${entry.id}.title`)}</h3>
            <p className={styles.place}>{t(`entries.${entry.id}.place`)}</p>
            <p>{t(`entries.${entry.id}.text`)}</p>
        </article>
    );
}

/** The class the map adds to a card once the road reaches it. */
export const LIT = styles.lit;
