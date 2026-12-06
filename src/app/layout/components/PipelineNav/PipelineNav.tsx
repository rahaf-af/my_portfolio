import { useRef } from 'react';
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

/** Quiet text links. Under the current section, a thin line fills up as you read through it. */
export function PipelineNav({ active }: PipelineNavProps) {
    const { t } = useTranslation();
    const onSectionClick = useSectionLink();
    const links = useRef<Array<HTMLAnchorElement | null>>([]);

    useScrollFrame(() => {
        const el = links.current[active];
        const section = document.getElementById(SECTIONS[active]);
        if (!el || !section) return;
        const rect = section.getBoundingClientRect();
        const fill = Math.min(1, Math.max(0, (window.innerHeight * ACTIVE_LINE - rect.top) / rect.height));
        el.style.setProperty('--fill', String(fill));
    });

    return (
        <nav className={styles.pipe} aria-label={t('nav.label')}>
            {SECTIONS.map((id, i) => (
                <a
                    key={id}
                    ref={(el) => {
                        links.current[i] = el;
                    }}
                    href={`/#${id}`}
                    onClick={onSectionClick(id)}
                    className={cx(styles.link, i === active && styles.active)}
                    aria-current={i === active ? 'location' : undefined}
                >
                    {t(`nav.${id}`)}
                </a>
            ))}
        </nav>
    );
}
