import { Database, Laptop, Server, Terminal, Wrench, type LucideIcon } from 'lucide-react';
import type { IconType } from 'react-icons';
import {
    SiAntdesign,
    SiBootstrap,
    SiCss,
    SiDjango,
    SiGit,
    SiGithub,
    SiHtml5,
    SiJavascript,
    SiNetlify,
    SiNextdotjs,
    SiOpenapiinitiative,
    SiPostgresql,
    SiPostman,
    SiPrisma,
    SiPython,
    SiReact,
    SiTailwindcss,
    SiTypescript,
} from 'react-icons/si';

/** 1 = beginner, 2 = intermediate, 3 = advanced (labels live in skills.json → levels) */
export type Level = 1 | 2 | 3;

export interface Skill {
    name: string;
    icon: IconType;
    /** brand color; 'currentColor' for black logos so they follow the theme */
    color: string;
    level: Level;
}

export type LayerId = 'core' | 'frameworks' | 'backend' | 'databases' | 'tools';

export interface SkillLayer {
    id: LayerId;
    icon: LucideIcon;
    /** each layer has its own accent color */
    accent: string;
    /** short tag shown in the console, e.g. «React» */
    tag: string;
    /** title of the little window that holds the live demo */
    window: string;
    skills: Skill[];
}

/** The whole stack, from what the user sees down to the tools underneath.
 *  Add a skill = add one line to its layer. Names of layers live in skills.json → layers.<id>. */
export const SKILL_LAYERS: SkillLayer[] = [
    {
        id: 'core',
        icon: Terminal,
        accent: '#B58CFF',
        tag: 'UI',
        window: 'preview · index.html',
        skills: [
            { name: 'JavaScript', icon: SiJavascript, color: '#E8C400', level: 3 },
            { name: 'TypeScript', icon: SiTypescript, color: '#3178C6', level: 2 },
            { name: 'HTML5', icon: SiHtml5, color: '#E34F26', level: 3 },
            { name: 'CSS3', icon: SiCss, color: '#2965F1', level: 3 },
        ],
    },
    {
        id: 'frameworks',
        icon: Laptop,
        accent: '#5EC8F2',
        tag: 'React',
        window: 'component · LikeButton.tsx',
        skills: [
            { name: 'React.js', icon: SiReact, color: '#149ECA', level: 3 },
            { name: 'Next.js', icon: SiNextdotjs, color: 'currentColor', level: 1 },
            { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4', level: 3 },
            { name: 'Ant Design', icon: SiAntdesign, color: '#1677FF', level: 3 },
            { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3', level: 2 },
        ],
    },
    {
        id: 'backend',
        icon: Server,
        accent: '#F5C77E',
        tag: 'API',
        window: 'request · /api/skills',
        skills: [
            { name: 'Python', icon: SiPython, color: '#3776AB', level: 3 },
            { name: 'Django', icon: SiDjango, color: '#2BA977', level: 3 },
            { name: 'REST APIs', icon: SiOpenapiinitiative, color: '#8E4BE0', level: 2 },
        ],
    },
    {
        id: 'databases',
        icon: Database,
        accent: '#7FD8B8',
        tag: 'DB',
        window: 'psql · skills_db',
        skills: [
            { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', level: 2 },
            { name: 'Prisma ORM', icon: SiPrisma, color: 'currentColor', level: 1 },
        ],
    },
    {
        id: 'tools',
        icon: Wrench,
        accent: '#FF9EC4',
        tag: 'Git',
        window: 'git · main',
        skills: [
            { name: 'Git', icon: SiGit, color: '#F05032', level: 3 },
            { name: 'GitHub', icon: SiGithub, color: 'currentColor', level: 3 },
            { name: 'Postman', icon: SiPostman, color: '#FF6C37', level: 2 },
            { name: 'Netlify', icon: SiNetlify, color: '#00C7B7', level: 2 },
        ],
    },
];

export const LEVEL_KEY: Record<Level, 'beginner' | 'intermediate' | 'advanced'> = {
    1: 'beginner',
    2: 'intermediate',
    3: 'advanced',
};
