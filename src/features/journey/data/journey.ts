import { BookOpen, Code, Layers, Rocket, type LucideIcon } from 'lucide-react';

/**
 * Every stop on the map, oldest first. Add a new object at the end and the road,
 * the pins, the compass and the stats all update by themselves.
 * Texts (title, place, text, short name) live in journey.json under entries.<id>.
 * Dates are 'YYYY-MM'.
 */
export interface JourneyEntry {
    id: 'uqu' | 'tuwaiq' | 'sda' | 'techwin';
    start: string;
    end: string;
    icon: LucideIcon;
    /** git-style decorations shown in the meta line */
    hash: string;
    branch?: string;
    ref?: string;
    refType?: 'tag' | 'head';
}

export const JOURNEY: JourneyEntry[] = [
    { id: 'uqu', start: '2020-09', end: '2024-11', icon: BookOpen, hash: '0b1d2e3', ref: 'tag: v1.0', refType: 'tag' },
    { id: 'tuwaiq', start: '2025-02', end: '2025-05', icon: Code, hash: 'c41a9f8', branch: 'tuwaiq' },
    { id: 'sda', start: '2025-08', end: '2025-11', icon: Layers, hash: '7e2b0d4', branch: 'sda' },
    { id: 'techwin', start: '2025-11', end: '2026-07', icon: Rocket, hash: 'a3f9c21', ref: 'HEAD → main', refType: 'head' },
];

/** The year the journey started (first stop). Used for the start flag and the years stat. */
export const START_YEAR = Number(JOURNEY[0].start.slice(0, 4));

/** Shown in the stats row. Will come from the certificates section once it is built. */
export const CERTIFICATES_COUNT = 4;
