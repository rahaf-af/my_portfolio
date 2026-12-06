import type { ReactNode } from 'react';
import type { SectionId } from '../../../app/navigation';
import { cx } from '../../lib/cx';
import { ScrollCue } from '../ScrollCue/ScrollCue';
import styles from './Section.module.css';

interface SectionProps {
    id: SectionId;
    /** «02», shown before the file name */
    number: string;
    /** the section's "file name", e.g. about-me.md (always English, it reads like code) */
    file: string;
    className?: string;
    children: ReactNode;
}

/** Shell shared by every chapter of the page: spacing, the file label,
 *  and the cue that leads into the next section (added automatically, in page order). */
export function Section({ id, number, file, className, children }: SectionProps) {
    return (
        <section id={id} className={cx(styles.chapter, className)}>
            <div className="container">
                <span className={styles.label}>
                    <span>{number}</span>
                    {file}
                </span>
                {children}
                <ScrollCue from={id} />
            </div>
        </section>
    );
}
