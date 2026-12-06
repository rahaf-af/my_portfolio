/** Fades out the splash written in index.html, then removes it from the page.
 *  Called once, right after the app has painted its first frame. */
export function hideSplash() {
    const splash = document.getElementById('splash');
    if (!splash) return;

    // two frames: the first lets React's first render reach the screen, the second starts the fade
    requestAnimationFrame(() =>
        requestAnimationFrame(() => {
            splash.classList.add('splash-out');
            const remove = () => splash.remove();
            splash.addEventListener('transitionend', remove, { once: true });
            window.setTimeout(remove, 800); // safety net: the splash can never stay
        }),
    );
}
