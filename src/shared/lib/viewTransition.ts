/**
 * Runs a DOM update inside a View Transition when the browser supports it
 * and the user has not asked for reduced motion. Falls back to a plain update.
 *
 * - kind 'theme': the new colors spread in a circle from `origin` (the switch).
 * - kind 'lang':  the old page fades out, the new one fades in (see global.css).
 * The update may be async: the new page is captured only once it resolves.
 */
interface Options {
    kind?: 'theme' | 'lang';
    /** where the theme circle starts; defaults to the center of the screen */
    origin?: Element | null;
}

export function withViewTransition(update: () => void | Promise<void>, { kind, origin }: Options = {}): void {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduce) {
        void update();
        return;
    }

    const root = document.documentElement;
    if (kind) root.classList.add(`vt-${kind}`);
    const transition = document.startViewTransition(update);

    if (kind === 'theme') {
        const box = origin?.getBoundingClientRect();
        const x = box ? box.left + box.width / 2 : window.innerWidth / 2;
        const y = box ? box.top + box.height / 2 : window.innerHeight / 2;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        void transition.ready.then(() => {
            root.animate(
                { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                { duration: 700, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
            );
        });
    }

    void transition.finished.finally(() => {
        if (kind) root.classList.remove(`vt-${kind}`);
    });
}

/** lets React finish rendering what an outside event (like a language change) asked for */
export const nextRender = () => new Promise<void>((resolve) => window.setTimeout(() => window.setTimeout(resolve, 0), 0));
