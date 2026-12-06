import { Laptop, Layers, type LucideIcon } from 'lucide-react';

/** Resume files live in /public/resume so they are served as-is.
 *  Replace a PDF there and the site picks it up, no code change needed. */
export interface Resume {
    id: 'frontend' | 'fullstack';
    file: string;
    icon: LucideIcon;
    tags: string[];
}

export const RESUMES: Resume[] = [
    {
        id: 'frontend',
        file: '/resume/rahaf-fallatah-frontend.pdf',
        icon: Laptop,
        tags: ['React', 'TypeScript', 'UI'],
    },
    {
        id: 'fullstack',
        file: '/resume/rahaf-fallatah-fullstack.pdf',
        icon: Layers,
        tags: ['React', 'Django', 'PostgreSQL'],
    },
];
