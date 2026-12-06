import { useCallback, useRef, useState } from 'react';

export interface ConsoleLine {
    id: number;
    time: string;
    /** index of the layer that wrote it, or -1 for the final "done" line */
    layer: number;
    text: string;
}

const MAX_LINES = 3;

/** The little console under the cards: every action in any demo is written here. */
export function useStackConsole() {
    const [lines, setLines] = useState<ConsoleLine[]>([]);
    const started = useRef(performance.now());
    const nextId = useRef(0);

    const log = useCallback((layer: number, text: string) => {
        const time = ((performance.now() - started.current) / 1000).toFixed(1);
        setLines((prev) => [...prev, { id: nextId.current++, time, layer, text }].slice(-MAX_LINES));
    }, []);

    const clear = useCallback(() => {
        started.current = performance.now();
        setLines([]);
    }, []);

    return { lines, log, clear };
}

export type LogFn = (text: string) => void;
