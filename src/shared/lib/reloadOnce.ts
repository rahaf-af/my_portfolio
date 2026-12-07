/** After a new deploy, a tab that was already open still points to the old file names,
 *  so opening a lazy page (like a project story) fails. One quiet reload fixes it.
 *  Guarded so it can never loop: at most one reload every 10 seconds. */
const KEY = 'reloaded-after-deploy';

export const CHUNK_ERROR = /dynamically imported module|Importing a module script failed|Loading chunk|Unable to preload CSS/i;

export function reloadOnce(): boolean {
    try {
        const last = Number(sessionStorage.getItem(KEY) ?? 0);
        if (Date.now() - last < 10_000) return false;
        sessionStorage.setItem(KEY, String(Date.now()));
    } catch {
        // storage blocked: still worth one reload
    }
    window.location.reload();
    return true;
}
