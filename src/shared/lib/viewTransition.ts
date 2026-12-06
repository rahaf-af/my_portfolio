/**
 * Runs a DOM update inside a View Transition when the browser supports it
 * and the user has not asked for reduced motion. Falls back to a plain update.
 */
export function withViewTransition(update: () => void): void {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!document.startViewTransition || reduce) {
        update();
        return;
    }

    document.startViewTransition(update);
}
