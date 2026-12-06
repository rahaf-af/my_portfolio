import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { AboutSection } from '../../features/about/AboutSection';
import { CertificatesSection } from '../../features/certificates/CertificatesSection';
import { ContactSection } from '../../features/contact/ContactSection';
import { HeroSection } from '../../features/hero/HeroSection';
import { JourneySection } from '../../features/journey/JourneySection';
import { ProjectsSection } from '../../features/projects/ProjectsSection';
import { SkillsSection } from '../../features/skills/SkillsSection';

/** The one-page portfolio. Each section is its own feature, added in order. */
export function HomePage() {
    const { hash } = useLocation();

    // arriving from another page with /#section: scroll there once the page is rendered
    useEffect(() => {
        if (!hash) return;
        const id = decodeURIComponent(hash.slice(1));
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
    }, [hash]);

    return (
        <>
            <HeroSection />
            <AboutSection />
            <JourneySection />
            <SkillsSection />
            <ProjectsSection />
            <CertificatesSection />
            <ContactSection />
        </>
    );
}
