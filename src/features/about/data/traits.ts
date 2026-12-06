import type { ComponentType } from 'react';
import { DetailsDemo } from '../components/TraitDemos/DetailsDemo';
import { InstantDemo } from '../components/TraitDemos/InstantDemo';
import { LearningDemo } from '../components/TraitDemos/LearningDemo';
import { ScreensDemo } from '../components/TraitDemos/ScreensDemo';

/** The four "living" cards. `key` links a card to its highlighted word in the story (<k1>…</k1>).
 *  Texts live in about.json under cards.<id>. */
export interface Trait {
    key: TraitKey;
    id: 'details' | 'screens' | 'instant' | 'learning';
    Demo: ComponentType<{ active: boolean }>;
}

export type TraitKey = 1 | 2 | 3 | 4;

export const TRAITS: Trait[] = [
    { key: 1, id: 'details', Demo: DetailsDemo },
    { key: 2, id: 'screens', Demo: ScreensDemo },
    { key: 3, id: 'instant', Demo: InstantDemo },
    { key: 4, id: 'learning', Demo: LearningDemo },
];
