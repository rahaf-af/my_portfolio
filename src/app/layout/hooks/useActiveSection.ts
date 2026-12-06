import { useState } from 'react';
import { useScrollFrame } from '../../../shared/hooks/useScrollFrame';
import { SECTIONS } from '../../navigation';

/** A section becomes active once its top passes this point of the viewport. */
export const ACTIVE_LINE = 0.45;

/** Index of the section currently being read (re-renders only when it changes). */
export function useActiveSection(): number {
    const [active, setActive] = useState(0);

    useScrollFrame(() => {
        const line = window.innerHeight * ACTIVE_LINE;
        let index = 0;
        SECTIONS.forEach((id, i) => {
            const el = document.getElementById(id);
            if (el && el.getBoundingClientRect().top < line) index = i;
        });
        setActive(index);
    });

    return active;
}
