import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SECTIONS, type SectionId } from '../../../app/navigation';
import { useSectionLink } from '../../../app/layout/hooks/useSectionLink';
import styles from './ScrollCue.module.css';

interface ScrollCueProps {
    /** the section this cue closes; it links to the one after it */
    from: SectionId;
}

/** The bridge between two sections: a short line with a light running down it,
 *  and a link to the next section. Renders nothing after the last section. */
export function ScrollCue({ from }: ScrollCueProps) {
    const { t } = useTranslation();
    const onSectionClick = useSectionLink();
    // the first section (top) is never the next one, so it has no label in common.json → next.*
    const next = SECTIONS[SECTIONS.indexOf(from) + 1] as Exclude<SectionId, 'top'> | undefined;
    if (!next) return null;

    return (
        <a className={styles.cue} href={`/#${next}`} onClick={onSectionClick(next)}>
            <span className={styles.label}>{t(`next.${next}`)}</span>
            <span className={styles.line} aria-hidden="true">
                <i />
            </span>
            <ChevronDown className={styles.chevron} aria-hidden="true" />
        </a>
    );
}
