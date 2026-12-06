import type { SectionId } from '../../../app/navigation';

/** What the memoji says, in order, each time she is clicked.
 *  `text` / `cta` are keys inside hero.json → bubble. */
export interface Greeting {
    text: 'hello' | 'welcome' | 'work' | 'about';
    cta?: 'workCta' | 'aboutCta';
    target?: SectionId;
}

export const GREETINGS: Greeting[] = [
    { text: 'hello' },
    { text: 'welcome' },
    { text: 'work', cta: 'workCta', target: 'projects' },
    { text: 'about', cta: 'aboutCta', target: 'about' },
];

/** How long the bubble stays: longer when it has a button to press */
export const BUBBLE_MS = { plain: 2600, withAction: 5000 } as const;
/** the first hello, counted from the moment the boot command finishes (she has just appeared) */
export const FIRST_GREETING_DELAY = 900;
