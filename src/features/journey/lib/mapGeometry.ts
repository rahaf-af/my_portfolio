/** Where everything on the treasure map goes, measured from the real card positions. */

export interface Point {
    x: number;
    y: number;
}

export interface Station extends Point {
    /** x of the card edge the dotted link runs to */
    linkX: number;
}

export interface MapGeometry {
    /** narrow screens: the road runs in a gutter beside full-width cards */
    small: boolean;
    road: string;
    stations: Station[];
    start: Point;
    end: Point;
    /** where the start flag sits (top-left corner, already adjusted for direction) */
    flag: Point;
}

export const SMALL_MAP = 1001;

interface Measure {
    map: HTMLElement;
    rows: HTMLElement[];
    cards: HTMLElement[];
    flagWidth: number;
    rtl: boolean;
}

/** A smooth S-curve through every point: each segment leaves and arrives vertically. */
function curveThrough(points: Point[]): string {
    let d = `M${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const dy = b.y - a.y;
        d += ` C${a.x} ${a.y + dy * 0.55} ${b.x} ${b.y - dy * 0.55} ${b.x} ${b.y}`;
    }
    return d;
}

export function measureMap({ map, rows, cards, flagWidth, rtl }: Measure): MapGeometry {
    const small = window.innerWidth < SMALL_MAP;
    const box = map.getBoundingClientRect();
    const width = box.width;

    const stations: Station[] = rows.map((row, k) => {
        const card = cards[k].getBoundingClientRect();
        const left = card.left - box.left;
        const right = card.right - box.left;

        if (small) {
            // zig-zag inside the gutter on the reading-start side
            const offset = k % 2 ? 40 : 22;
            const x = rtl ? width - offset : offset;
            return { x, y: row.offsetTop + 40, linkX: rtl ? right : left };
        }

        // big screens: the pin sits 90px beside the card, on the side facing the middle
        const cardOnRight = left + card.width / 2 > width / 2;
        const x = cardOnRight ? left - 90 : right + 90;
        return { x, y: row.offsetTop + row.offsetHeight / 2, linkX: cardOnRight ? left : right };
    });

    const last = rows[rows.length - 1];
    const lastBottom = last.offsetTop + last.offsetHeight;
    const start = small ? { x: rtl ? width - 31 : 31, y: 6 } : { x: width / 2, y: 0 };
    const end = { x: width / 2, y: lastBottom + (small ? 96 : 110) };

    // on phones the road first runs down the gutter past the last card, then turns to the finish
    const via = small ? [{ x: stations[stations.length - 1].x, y: lastBottom - 6 }] : [];
    const road = curveThrough([start, ...stations, ...via, end]);

    const flag = small ? { x: rtl ? start.x - flagWidth - 26 : start.x + 26, y: start.y } : { x: start.x, y: 0 };

    return { small, road, stations, start, end, flag };
}
