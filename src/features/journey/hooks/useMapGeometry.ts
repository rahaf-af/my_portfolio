import { useLayoutEffect, useState, type RefObject } from 'react';
import { useLanguage } from '../../../shared/i18n/useLanguage';
import { measureMap, type MapGeometry } from '../lib/mapGeometry';

interface Refs {
    map: RefObject<HTMLDivElement | null>;
    rows: RefObject<Array<HTMLDivElement | null>>;
    cards: RefObject<Array<HTMLElement | null>>;
    flag: RefObject<HTMLSpanElement | null>;
}

/** Measures the cards and recomputes the road whenever the map resizes or the language flips. */
export function useMapGeometry({ map, rows, cards, flag }: Refs): MapGeometry | null {
    const { language, isRtl } = useLanguage();
    const [geometry, setGeometry] = useState<MapGeometry | null>(null);

    useLayoutEffect(() => {
        const el = map.current;
        if (!el) return;

        const update = () => {
            const rowEls = rows.current.filter((r): r is HTMLDivElement => !!r);
            const cardEls = cards.current.filter((c): c is HTMLElement => !!c);
            if (!rowEls.length || rowEls.length !== cardEls.length) return;
            setGeometry(
                measureMap({ map: el, rows: rowEls, cards: cardEls, flagWidth: flag.current?.offsetWidth ?? 0, rtl: isRtl }),
            );
        };

        update();
        const observer = new ResizeObserver(update);
        observer.observe(el);
        return () => observer.disconnect();
    }, [map, rows, cards, flag, language, isRtl]);

    return geometry;
}
