import { useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useReducedMotion } from '../../../../shared/hooks/useReducedMotion';
import { useScrollFrame } from '../../../../shared/hooks/useScrollFrame';
import { cx } from '../../../../shared/lib/cx';
import styles from './Statement.module.css';

interface Token {
    text: string;
    highlight: boolean;
    space: boolean;
}

/** "a <hl>b c</hl>: d" → tokens. Words and spaces stay separate, so punctuation stays glued
 *  to its word exactly as written in the translation file. */
function toTokens(source: string): Token[] {
    return source
        .split(/(<hl>.*?<\/hl>)/)
        .filter(Boolean)
        .flatMap((part) => {
            const highlight = part.startsWith('<hl>');
            const text = highlight ? part.slice(4, -5) : part;
            return text
                .split(/(\s+)/)
                .filter(Boolean)
                .map((t) => ({ text: t, highlight, space: /^\s+$/.test(t) }));
        });
}

/** The big sentence: words light up one by one as you scroll through it. */
export function Statement() {
    const { t } = useTranslation('about');
    const reduce = useReducedMotion();
    const source = t('statement');
    const tokens = useMemo(() => toTokens(source), [source]);
    const wordCount = tokens.filter((t) => !t.space).length;
    const container = useRef<HTMLParagraphElement>(null);

    useScrollFrame(() => {
        const el = container.current;
        if (!el) return;
        const vh = window.innerHeight;
        const rect = el.getBoundingClientRect();
        const progress = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
        const lit = Math.round(progress * wordCount);
        [...el.children].forEach((child, i) => child.classList.toggle(styles.on, i < lit));
    });

    return (
        <p ref={container} className={styles.statement}>
            {tokens.map((token, i) =>
                token.space ? (
                    token.text
                ) : (
                    <span key={`${source.length}-${i}`} className={cx(styles.word, token.highlight && styles.hl)}>
                        {token.text}
                    </span>
                ),
            )}
        </p>
    );
}
