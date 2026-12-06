import { useRef } from 'react';
import { useScrollFrame } from '../../../shared/hooks/useScrollFrame';

/** As each sticky card is covered by the next one, it shrinks and dims a little,
 *  like a pile of cards (on every screen size). Writes straight to the DOM: no re-render while scrolling. */
export function useStackDepth() {
    const cards = useRef<Array<HTMLElement | null>>([]);

    useScrollFrame(() => {
        const list = cards.current;
        list.forEach((card, k) => {
            if (!card) return;
            // a card taller than the screen (phones) sticks only once its bottom is in view,
            // so every part of it is seen before the next one slides over it
            card.style.setProperty('--fit-top', `${window.innerHeight - card.offsetHeight - 16}px`);
            const next = list[k + 1];
            if (!next) {
                card.style.transform = '';
                card.style.filter = '';
                return;
            }
            const a = card.getBoundingClientRect();
            const b = next.getBoundingClientRect();
            const covered = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
            card.style.transform = covered ? `scale(${1 - covered * 0.06})` : '';
            // on the light stage a strong dim turns grey, so it stays gentle there
            const dim = document.documentElement.classList.contains('light') ? 0.12 : 0.35;
            card.style.filter = covered ? `brightness(${1 - covered * dim})` : '';
        });
    });

    const setCard = (index: number) => (el: HTMLElement | null) => {
        cards.current[index] = el;
    };

    return setCard;
}
