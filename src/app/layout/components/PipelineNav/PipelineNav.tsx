import { Fragment, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useScrollFrame } from '../../../../shared/hooks/useScrollFrame';
import { cx } from '../../../../shared/lib/cx';
import { SECTIONS } from '../../../navigation';
import { ACTIVE_LINE } from '../../hooks/useActiveSection';
import { useSectionLink } from '../../hooks/useSectionLink';
import styles from './PipelineNav.module.css';

interface PipelineNavProps {
    active: number;
}

/** Section names joined by lines that fill up as you read through each section. */
export function PipelineNav({ active }: PipelineNavProps) {
    const { t } = useTranslation();
    const onSectionClick = useSectionLink();
    const lines = useRef<Array<HTMLSpanElement | null>>([]);

    useScrollFrame(() => {
        const line = window.innerHeight * ACTIVE_LINE;
        lines.current.forEach((el, i) => {
            if (!el) return;
            let fill = 0;
            if (i < active) fill = 1;
            else if (i === active) {
                const section = document.getElementById(SECTIONS[i]);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    fill = Math.min(1, Math.max(0, (line - rect.top) / rect.height));
                }
            }
            el.style.setProperty('--fill', String(fill));
        });
    });

    return (
        <nav className={styles.pipe} aria-label={t('nav.label')}>
            {SECTIONS.map((id, i) => (
                <Fragment key={id}>
                    {i > 0 && (
                        <span
                            className={styles.line}
                            ref={(el) => {
                                lines.current[i - 1] = el;
                            }}
                            aria-hidden="true"
                        />
                    )}
                    <a
                        href={`/#${id}`}
                        onClick={onSectionClick(id)}
                        className={cx(styles.link, i < active && styles.done, i === active && styles.active)}
                        aria-current={i === active ? 'location' : undefined}
                    >
                        <i className={styles.dot} aria-hidden="true" />
                        {t(`nav.${id}`)}
                    </a>
                </Fragment>
            ))}
        </nav>
    );
}
