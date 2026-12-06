import type { IconType } from 'react-icons';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { Mail, type LucideIcon } from 'lucide-react';

/** The ways to reach her, shown next to the chat. Edit the links here. */
export interface ContactWay {
    id: 'email' | 'linkedin' | 'github';
    icon: LucideIcon | IconType;
    href: string;
    /** shown under the name, always in Latin letters */
    handle: string;
}

export const CONTACT_WAYS: ContactWay[] = [
    { id: 'email', icon: Mail, href: 'mailto:rahaf77553@gmail.com', handle: 'rahaf77553@gmail.com' },
    { id: 'linkedin', icon: FaLinkedinIn, href: 'https://linkedin.com/in/rahaffalatah', handle: '/in/rahaffalatah' },
    { id: 'github', icon: FaGithub, href: 'https://github.com/rahaf-af', handle: '/rahaf-af' },
];

/** the "plain build log" printed after the launch (it reads like a terminal, so it stays in English) */
export const BUILD_LOG = ['› building…', '› optimizing for every screen', '› checking the last pixel', '› deployed'];

/** the three questions of the chat, in order (texts in contact.json → chat.<key>) */
export const QUESTIONS = [
    { key: 'name', valid: (v: string) => v.trim().length > 1 },
    { key: 'email', valid: (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), ltr: true },
    { key: 'message', valid: (v: string) => v.trim().length >= 10, long: true },
] as const;

export type Answers = Record<(typeof QUESTIONS)[number]['key'], string>;
