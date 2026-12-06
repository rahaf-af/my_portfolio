import { useEffect, useState } from 'react';
import { useReducedMotion } from '../../../shared/hooks/useReducedMotion';
import { wait } from '../../../shared/lib/wait';

interface Options {
    startDelay?: number;
    speed?: number;
    endDelay?: number;
}

/** Types `text` one character at a time. `done` turns true once it finished (plus endDelay). */
export function useTypewriter(text: string, { startDelay = 400, speed = 38, endDelay = 250 }: Options = {}) {
    const reduce = useReducedMotion();
    const [typed, setTyped] = useState('');
    const [done, setDone] = useState(false);

    useEffect(() => {
        if (reduce) return;
        let cancelled = false;

        (async () => {
            await wait(startDelay);
            for (let i = 1; i <= text.length; i++) {
                if (cancelled) return;
                setTyped(text.slice(0, i));
                await wait(speed);
            }
            await wait(endDelay);
            if (!cancelled) setDone(true);
        })();

        return () => {
            cancelled = true;
        };
    }, [text, reduce, startDelay, speed, endDelay]);

    // with reduced motion there is nothing to animate: show everything right away
    return reduce ? { typed: text, done: true } : { typed, done };
}
