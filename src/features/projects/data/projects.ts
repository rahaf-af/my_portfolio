import type { IconType } from 'react-icons';
import { SiAntdesign, SiNeon, SiNextdotjs, SiPostgresql, SiPrisma, SiReact, SiReactquery, SiTailwindcss, SiTypescript } from 'react-icons/si';
import marsadAbout from '../../../assets/images/projects/marsad/marsad-about.webp';
import marsadEmployment from '../../../assets/images/projects/marsad/marsad-employment.webp';
import marsadExplorer from '../../../assets/images/projects/marsad/marsad-explorer-mobile.webp';
import marsadOverview from '../../../assets/images/projects/marsad/marsad-overview.webp';
import marsadPoster from '../../../assets/images/projects/marsad/marsad-poster.webp';
import marsadWomen from '../../../assets/images/projects/marsad/marsad-women.webp';

/* ============================================================
   ADD A PROJECT = add one object to PROJECTS below
   + its texts in locales/ar|en/projects.json → items.<id>
   (+ story.<id> if it has a story page). Nothing else to change.

   accent  the project's own brand color: it tints the card's glow,
           the floating chips and the big outlined word.
   media   what plays inside the browser frame (first match wins):
             video  a short muted recording in public/videos/ (8 to 12s, loops)
             shots  16:10 screenshots: the frame scrolls through them
           with neither, a 'wip' project shows its name on a soft gradient,
           and the 'next' card shows a blinking terminal line.
   ============================================================ */

export type ProjectStatus = 'live' | 'wip' | 'next';

export interface StoryStep {
    /** key in projects.json → story.<id>.steps.<key> */
    key: 's1' | 's2' | 's3' | 's4' | 's5';
    image: string;
    /** the path shown in the fake address bar */
    path: string;
    /** show this screenshot inside a phone instead of a browser */
    phone?: boolean;
}

export interface Project {
    id: 'marsad' | 'lavendra' | 'next';
    /** the big outlined word behind the card (Latin letters) */
    word: string;
    accent: string;
    status: ProjectStatus;
    media?: { video?: string; poster?: string; shots?: string[]; ratio?: number };
    /** leave '' and the button is simply not shown */
    liveUrl: string;
    githubUrl: string;
    tags: string[];
    /** number of floating chips (texts in projects.json → items.<id>.chips.c1, c2, c3) */
    chips: number;
    story?: StoryStep[];
}

export const PROJECTS: Project[] = [
    {
        id: 'marsad',
        word: 'MARSAD',
        accent: '#2BA977',
        status: 'live',
        media: { video: '/videos/marsad-preview.mp4', poster: marsadPoster, ratio: 1600 / 930 },
        liveUrl: 'https://marsad-ksa.netlify.app/', // ← Marsad's live link, e.g. 'https://….netlify.app'
        githubUrl: 'https://github.com/rahaf-af/Marsad', // ← Marsad's GitHub repository link
        tags: ['React', 'TypeScript', 'Ant Design', 'TanStack Query', 'Recharts', 'i18next'],
        chips: 3,
        story: [
            { key: 's1', image: marsadOverview, path: '/' },
            { key: 's2', image: marsadEmployment, path: '/employment' },
            { key: 's3', image: marsadWomen, path: '/women' },
            { key: 's4', image: marsadExplorer, path: '/explorer', phone: true },
            { key: 's5', image: marsadAbout, path: '/about' },
        ],
    },
    {
        id: 'lavendra',
        word: 'LAVENDRA',
        accent: '#B58CFF',
        status: 'wip',
        liveUrl: '',
        githubUrl: 'https://github.com/rahaf-af/lavendra.git', // ← Lavendra's GitHub repository link
        tags: ['Next.js', 'TypeScript', 'Ant Design', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Neon'],
        chips: 0,
    },
    {
        id: 'next',
        word: 'NEXT',
        accent: '#FF9EC4',
        status: 'next',
        liveUrl: '',
        githubUrl: '',
        tags: [],
        chips: 0,
    },
];

/** logos for the tech tags, in their brand colors (a tag without a logo just shows its name) */
export const TAG_ICONS: Record<string, { icon: IconType; color: string }> = {
    React: { icon: SiReact, color: '#149ECA' },
    TypeScript: { icon: SiTypescript, color: '#3178C6' },
    'Ant Design': { icon: SiAntdesign, color: '#1677FF' },
    'TanStack Query': { icon: SiReactquery, color: '#FF4154' },
    'Next.js': { icon: SiNextdotjs, color: 'currentColor' },
    'Tailwind CSS': { icon: SiTailwindcss, color: '#06B6D4' },
    PostgreSQL: { icon: SiPostgresql, color: '#4169E1' },
    Prisma: { icon: SiPrisma, color: 'currentColor' },
    Neon: { icon: SiNeon, color: '#00E599' },
};

/** projects that have a story page (texts in projects.json → story.<id>) */
export type StoryId = 'marsad';
export type StoryProject = Project & { id: StoryId; story: StoryStep[] };

export const getStoryProject = (id: string | undefined) =>
    PROJECTS.find((p): p is StoryProject => p.id === id && Boolean(p.story));

/** the address shown in the browser frames: the live domain once it is filled in */
export const hostOf = (project: Project) => {
    try {
        return project.liveUrl ? new URL(project.liveUrl).host : `${project.id}.app`;
    } catch {
        return `${project.id}.app`;
    }
};
