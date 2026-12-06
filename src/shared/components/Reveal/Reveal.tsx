import type { CSSProperties, HTMLAttributes } from 'react';
import { useInView } from '../../hooks/useInView';
import { cx } from '../../lib/cx';
import styles from './Reveal.module.css';

interface RevealProps extends HTMLAttributes<HTMLElement> {
    as?: 'div' | 'article' | 'section' | 'li';
    /** stagger: each step adds a small delay */
    delay?: number;
}

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({ as = 'div', delay = 0, className, style, children, ...rest }: RevealProps) {
    const { ref, inView } = useInView<HTMLDivElement>();
    const Tag = as as 'div';

    return (
        <Tag
            ref={ref}
            className={cx(styles.reveal, inView && styles.in, className)}
            style={{ '--d': delay, ...style } as CSSProperties}
            {...rest}
        >
            {children}
        </Tag>
    );
}
