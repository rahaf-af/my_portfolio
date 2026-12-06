/** Page sections in scroll order. The ids match each section's `id` attribute,
 *  and the labels live in common.json under `nav.<id>`. */
export const SECTIONS = ['top', 'about', 'journey', 'skills', 'projects', 'certificates', 'contact'] as const;

export type SectionId = (typeof SECTIONS)[number];
