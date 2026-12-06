import { useEffect, useRef, useState } from 'react';

interface Options {
    threshold?: number;
    rootMargin?: string;
    /** stop watching after the first time it is seen (default true) */
    once?: boolean;
}

/** True while the element is on screen (or forever after the first time, with `once`). */
export function useInView<T extends Element>({ threshold = 0.12, rootMargin = '0px 0px -6% 0px', once = true }: Options = {}) {
    const ref = useRef<T>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    if (once) observer.disconnect();
                } else if (!once) setInView(false);
            },
            { threshold, rootMargin },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold, rootMargin, once]);

    return { ref, inView };
}
