import type { SectionId } from '../../../app/navigation';

/** Words the hero terminal understands that jump to a section. */
export const SECTION_COMMANDS: Record<string, SectionId> = {
    about: 'about',
    journey: 'journey',
    skills: 'skills',
    projects: 'projects',
    work: 'projects',
    certificates: 'certificates',
    contact: 'contact',
};

/** Commands listed by `help` (besides the section names). */
export const EXTRA_COMMANDS = ['theme', 'whoami', 'cv'] as const;

/** Quick suggestions shown under the terminal. */
export const SUGGESTED_COMMANDS = ['help', 'projects', 'theme', 'whoami', 'sudo hire rahaf'] as const;

/** The line typed out above the name when the page opens. */
export const BOOT_COMMAND = 'npx create-portfolio@v2 rahaf';
