/* Every section has its own translation file (namespace) in both languages.
   Adding a section = add `<name>.json` to ar/ and en/, then register it here. */
import arAbout from './locales/ar/about.json';
import arCertificates from './locales/ar/certificates.json';
import arCommon from './locales/ar/common.json';
import arContact from './locales/ar/contact.json';
import arHero from './locales/ar/hero.json';
import arJourney from './locales/ar/journey.json';
import arProjects from './locales/ar/projects.json';
import arSkills from './locales/ar/skills.json';
import enAbout from './locales/en/about.json';
import enCertificates from './locales/en/certificates.json';
import enCommon from './locales/en/common.json';
import enContact from './locales/en/contact.json';
import enHero from './locales/en/hero.json';
import enJourney from './locales/en/journey.json';
import enProjects from './locales/en/projects.json';
import enSkills from './locales/en/skills.json';

export const resources = {
    ar: { common: arCommon, hero: arHero, about: arAbout, journey: arJourney, skills: arSkills, projects: arProjects, certificates: arCertificates, contact: arContact },
    en: { common: enCommon, hero: enHero, about: enAbout, journey: enJourney, skills: enSkills, projects: enProjects, certificates: enCertificates, contact: enContact },
} as const;

export const NAMESPACES = ['common', 'hero', 'about', 'journey', 'skills', 'projects', 'certificates', 'contact'] as const;
export const DEFAULT_NAMESPACE = 'common';
