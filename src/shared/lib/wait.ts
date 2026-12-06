/** Promise-based delay, used for small choreographed sequences. */
export function wait(ms: number): Promise<void> {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
}
