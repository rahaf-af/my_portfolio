import type { CSSProperties, Ref } from 'react';
import { useTranslation } from 'react-i18next';
import { useSectionLink } from '../../../../app/layout/hooks/useSectionLink';
import styles from './FinishMark.module.css';

interface FinishMarkProps {
    ref?: Ref<HTMLAnchorElement>;
    x: number;
    y: number;
}

/** The ✕ at the end of the road: "the next stop? maybe it's with you" → contact. */
export function FinishMark({ ref, x, y }: FinishMarkProps) {
    const { t } = useTranslation('journey');
    const onSectionClick = useSectionLink();

    return (
        <a ref={ref} className={styles.mark} href="/#contact" onClick={onSectionClick('contact')} style={{ left: x, top: y }}>
            <span className={styles.x} aria-hidden="true">
                ✕
                {Array.from({ length: 6 }, (_, i) => (
                    <i key={i} style={{ '--a': `${i * 60}deg` } as CSSProperties} />
                ))}
            </span>
            <span>
                <b>{t('finish.title')}</b>
                <small>{t('finish.text')}</small>
            </span>
        </a>
    );
}

export const FINISH = { lit: styles.lit, burst: styles.burst };
