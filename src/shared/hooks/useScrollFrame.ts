import { useEffect, useRef } from 'react';

/**
 * Calls `onFrame` at most once per animation frame while the page scrolls or resizes,
 * and once on mount. Use it for scroll-linked visuals that write to the DOM directly
 * (CSS variables, classes) so React does not re-render on every scroll event.
 */
export function useScrollFrame(onFrame: () => void): void {
    const callback = useRef(onFrame);

    useEffect(() => {
        callback.current = onFrame;
    });

    useEffect(() => {
        let frame = 0;
        const schedule = () => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
                frame = 0;
                callback.current();
            });
        };

        schedule();
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
        };
    }, []);
}
