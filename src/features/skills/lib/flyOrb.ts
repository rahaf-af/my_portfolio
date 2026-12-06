/** Draws a glowing curve between two elements inside `svg` and flies a little light along it.
 *  Resolves when the light lands. Pure DOM: no React re-render per frame. */

const NS = 'http://www.w3.org/2000/svg';

function make<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
}

export function flyOrb(svg: SVGSVGElement, from: Element, to: Element, classes: { path: string; orb: string; ring: string }): Promise<void> {
    return new Promise((resolve) => {
        const box = svg.getBoundingClientRect();
        const a = from.getBoundingClientRect();
        const b = to.getBoundingClientRect();
        const x1 = a.left + a.width / 2 - box.left;
        const y1 = a.top + a.height / 2 - box.top;
        const x2 = b.left + b.width / 2 - box.left;
        const y2 = b.top + b.height / 2 - box.top;

        // arc above the cards when moving sideways, bulge outward when moving straight up/down
        const vertical = Math.abs(x2 - x1) < 60;
        const cx = vertical ? Math.max(x1, x2) + 90 : (x1 + x2) / 2;
        const cy = vertical ? (y1 + y2) / 2 : Math.min(y1, y2) - 90;

        svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
        const path = make('path', { d: `M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`, class: classes.path, pathLength: 1 });
        const orb = make('circle', { r: 7, class: classes.orb });
        svg.append(path, orb);

        const length = path.getTotalLength();
        // slower than it looks: the eye needs time to follow it
        const duration = Math.min(2400, 1200 + length * 1.5);
        const start = performance.now();

        const step = (now: number) => {
            const q = Math.min(1, (now - start) / duration);
            // ease in and out (sine): starts softly, glides, lands softly
            const e = -(Math.cos(Math.PI * q) - 1) / 2;
            const p = path.getPointAtLength(e * length);
            path.style.strokeDashoffset = String(1 - e);
            orb.setAttribute('cx', String(p.x));
            orb.setAttribute('cy', String(p.y));
            if (q < 1) {
                requestAnimationFrame(step);
                return;
            }
            const ring = make('circle', { cx: x2, cy: y2, r: 14, class: classes.ring });
            svg.append(ring);
            orb.remove();
            path.style.opacity = '0';
            window.setTimeout(() => {
                path.remove();
                ring.remove();
            }, 900);
            resolve();
        };
        requestAnimationFrame(step);
    });
}
