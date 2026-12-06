import { useTranslation } from 'react-i18next';
import { Reveal } from '../../shared/components/Reveal/Reveal';
import { Section } from '../../shared/components/Section/Section';
import { ProjectCard } from './components/ProjectCard/ProjectCard';
import { PROJECTS } from './data/projects';
import { useStackDepth } from './hooks/useStackDepth';
import styles from './ProjectsSection.module.css';

export function ProjectsSection() {
    const { t } = useTranslation('projects');
    const setCard = useStackDepth();

    return (
        <Section id="projects" number="05" file="~/projects">
            <h2 className={styles.title}>
                <Reveal as="div">{t('title.lead')}</Reveal>
                <Reveal as="div" delay={1} className={styles.soft}>
                    {t('title.soft')}
                </Reveal>
            </h2>
            <div className={styles.stack}>
                {PROJECTS.map((project, i) => (
                    <ProjectCard key={project.id} ref={setCard(i)} project={project} index={i} total={PROJECTS.length} />
                ))}
            </div>
        </Section>
    );
}
