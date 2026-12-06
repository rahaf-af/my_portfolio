import { ArrowLeft, Globe } from 'lucide-react';
import { useEffect, useState, type CSSProperties, type PointerEvent, type Ref } from 'react';
import { SiGithub } from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useSectionLink } from '../../../../app/layout/hooks/useSectionLink';
import { buttonClassName, ButtonContent } from '../../../../shared/components/Button/Button';
import { useInView } from '../../../../shared/hooks/useInView';
import { cx } from '../../../../shared/lib/cx';
import type { Project } from '../../data/projects';
import { DeviceFrame } from '../DeviceFrame/DeviceFrame';
import { StatusPill } from '../StatusPill/StatusPill';
import { TechTag } from '../TechTag/TechTag';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
    project: Project;
    index: number;
    total: number;
    /** the stack needs each card to shrink it as the next one slides over */
    ref?: Ref<HTMLElement>;
}

const pad = (n: number) => String(n).padStart(2, '0');
const CHIP_KEYS = ['c1', 'c2', 'c3'] as const;

/** One project on its own dark stage: the words on one side, the product in a tilted browser on the other. */
export function ProjectCard({ project, index, total, ref }: ProjectCardProps) {
    const { t } = useTranslation('projects');
    const onSectionClick = useSectionLink();
    const { ref: viewRef, inView } = useInView<HTMLElement>({ once: false, threshold: 0.35, rootMargin: '0px' });
    const [shown, setShown] = useState(false);
    const { id } = project;
    const name = t(`items.${id}.name`);

    // the entrance plays once; the video keeps following inView
    useEffect(() => {
        if (inView) setShown(true);
    }, [inView]);

    const setRefs = (el: HTMLElement | null) => {
        viewRef.current = el;
        if (typeof ref === 'function') ref(el);
        else if (ref) ref.current = el;
    };

    // pointer position as CSS variables: the light follows it and the browser tilts toward it
    const onPointerMove = (event: PointerEvent<HTMLElement>) => {
        const card = event.currentTarget;
        const box = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - box.left}px`);
        card.style.setProperty('--my', `${event.clientY - box.top}px`);
        card.style.setProperty('--px', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
        card.style.setProperty('--py', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
    };
    const onPointerLeave = (event: PointerEvent<HTMLElement>) => {
        event.currentTarget.style.setProperty('--px', '0');
        event.currentTarget.style.setProperty('--py', '0');
    };

    return (
        <article
            ref={setRefs}
            className={cx(styles.card, shown && styles.shown)}
            style={{ '--i': index, '--acc': project.accent, '--len': project.word.length } as CSSProperties}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
        >
            <span className={styles.border} aria-hidden="true" />
            <span className={styles.word} aria-hidden="true">
                {project.word}
            </span>

            <div className={styles.info}>
                <div className={styles.top}>
                    <span className={styles.num}>
                        <b>{pad(index + 1)}</b> / {pad(total)}
                    </span>
                    <StatusPill status={project.status} />
                </div>
                <p className={styles.type}>{t(`items.${id}.type`)}</p>
                <h3>
                    {name.split(' ').map((word, k) => (
                        <span key={k} className={styles.w} style={{ '--w': k } as CSSProperties}>
                            <span>{word}</span>
                        </span>
                    ))}
                </h3>
                <p className={styles.desc}>{t(`items.${id}.desc`)}</p>
                {project.tags.length > 0 && (
                    <div className={styles.tags}>
                        {project.tags.map((tag) => (
                            <TechTag key={tag} name={tag} tone="card" />
                        ))}
                    </div>
                )}

                <div className={styles.actions}>
                    {project.story && (
                        <Link to={`/projects/${id}`} className={buttonClassName('primary', 'lg', styles.story)}>
                            <ButtonContent chipIcon={<ArrowLeft className={styles.flip} />}>{t('actions.story')}</ButtonContent>
                        </Link>
                    )}
                    {project.liveUrl && (
                        <a className={styles.icon} href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={t('actions.live')} data-tip={t('actions.live')}>
                            <Globe aria-hidden="true" />
                        </a>
                    )}
                    {project.githubUrl && (
                        <a className={styles.icon} href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={t('actions.github')} data-tip={t('actions.github')}>
                            <SiGithub aria-hidden="true" />
                        </a>
                    )}
                    {project.status === 'wip' && <span className={styles.soon}>{t('actions.soon')}</span>}
                    {project.status === 'next' && (
                        <a href="/#contact" onClick={onSectionClick('contact')} className={buttonClassName('primary', 'lg', styles.story)}>
                            <ButtonContent chipIcon={<ArrowLeft className={styles.flip} />}>{t('actions.talk')}</ButtonContent>
                        </a>
                    )}
                </div>
            </div>

            <div className={styles.media}>
                <DeviceFrame project={project} playing={inView} />
                {CHIP_KEYS.slice(0, project.chips).map((key, k) => (
                    <span key={key} className={cx(styles.chip, styles[`c${k}`])}>
                        {t(`items.${id}.chips.${key}`)}
                    </span>
                ))}
            </div>
        </article>
    );
}
