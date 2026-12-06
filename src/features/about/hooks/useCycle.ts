import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../../shared/hooks/useReducedMotion';

/** Steps through 0..length-1 every `ms` while `running` (and motion is allowed). */
export function useCycle(length: number, ms: number, running: boolean): number {
    const reduce = useReducedMotion();
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (!running || reduce) return;
        const timer = window.setInterval(() => setIndex((i) => (i + 1) % length), ms);
        return () => window.clearInterval(timer);
    }, [length, ms, running, reduce]);

    return index;
}
