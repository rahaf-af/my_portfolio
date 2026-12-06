import { ArrowRight, Globe } from 'lucide-react';
import { useEffect, type CSSProperties } from 'react';
import { SiGithub } from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { LinkButton } from '../../shared/components/Button/Button';
import { StoryStage } from '../../features/projects/components/StoryStage/StoryStage';
import { TechTag } from '../../features/projects/components/TechTag/TechTag';
import { getStoryProject } from '../../features/projects/data/projects';
import { NotFoundPage } from '../NotFoundPage/NotFoundPage';
import styles from './ProjectPage.module.css';

const META = ['role', 'type', 'languages', 'status'] as const;

/** /projects/:id: the story of one project, step by step, with its real screens. */
export function ProjectPage() {
    const { id } = useParams();
    const { t, i18n } = useTranslation('projects');
    const { t: tCommon } = useTranslation();
    const project = getStoryProject(id);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, [id]);

    // the tab title: «مرصد · رهف فلاته»
    useEffect(() => {
        if (project) document.title = `${t(`items.${project.id}.name`)} · ${tCommon('brand')}`;
    }, [project, t, tCommon, i18n.language]);

    if (!project) return <NotFoundPage />;

    const back = (
        <Link to="/#projects" className={styles.back}>
            <ArrowRight aria-hidden="true" className={styles.flip} />
            {t('story.back')}
        </Link>
    );

    return (
        <article className={styles.page} style={{ '--acc': project.accent } as CSSProperties}>
            <div className={styles.bar}>
                <div className="container">
                    {back}
                    <div className={styles.links}>
                        {project.liveUrl && (
                            <LinkButton href={project.liveUrl} target="_blank" rel="noreferrer" icon={<Globe aria-hidden="true" />}>
                                {t('actions.live')}
                            </LinkButton>
                        )}
                        {project.githubUrl && (
                            <LinkButton variant="ghost" href={project.githubUrl} target="_blank" rel="noreferrer" icon={<SiGithub aria-hidden="true" />}>
                                {t('actions.github')}
                            </LinkButton>
                        )}
                    </div>
                </div>
            </div>

            <div className="container">
                <header className={styles.head}>
                    <span className={styles.label}>● live · build passing</span>
                    <h1 className={styles.title}>
                        {t(`items.${project.id}.name`)}.
                        <span className={styles.soft}>{t(`story.${project.id}.subtitle`)}</span>
                    </h1>
                </header>

                <dl className={styles.meta}>
                    {META.map((key) => (
                        <div key={key}>
                            <dt>{t(`story.meta.${key}`)}</dt>
                            <dd>{t(`story.${project.id}.${key}`)}</dd>
                        </div>
                    ))}
                </dl>

                <StoryStage project={project} />

                <footer className={styles.foot}>
                    <div className={styles.tags}>
                        {project.tags.map((tag) => (
                            <TechTag key={tag} name={tag} />
                        ))}
                    </div>
                    <Link to="/#projects" className={styles.backBottom}>
                        <ArrowRight aria-hidden="true" className={styles.flip} />
                        {t('story.backBottom')}
                    </Link>
                </footer>
            </div>
        </article>
    );
}
