import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useInView } from '../../hooks/useInView';
import { useLanguage } from '../../i18n/useLanguage';
import { formatNumber } from '../../lib/format';

interface CountUpProps {
    to: number;
    duration?: number;
    suffix?: string;
}

/** Counts from 0 to `to` the first time it scrolls into view, in the page's digits. */
export function CountUp({ to, duration = 1400, suffix = '' }: CountUpProps) {
    const { language } = useLanguage();
    const reduce = useReducedMotion();
    const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.6 });
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!inView) return;
        if (reduce) {
            setValue(to);
            return;
        }
        let frame = 0;
        const start = performance.now();
        const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [inView, to, duration, reduce]);

    return (
        <span ref={ref}>
            {formatNumber(value, language)}
            {suffix}
        </span>
    );
}
