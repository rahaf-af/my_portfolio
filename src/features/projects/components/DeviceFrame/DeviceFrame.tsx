import { Globe } from 'lucide-react';
import { useEffect, useRef, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { useReducedMotion } from '../../../../shared/hooks/useReducedMotion';
import { cx } from '../../../../shared/lib/cx';
import { hostOf, type Project } from '../../data/projects';
import styles from './DeviceFrame.module.css';

interface DeviceFrameProps {
    project: Project;
    /** the card is on screen: play the video, run the animations */
    playing: boolean;
}

/** A tilted browser window showing the product: a looping recording, scrolling screenshots,
 *  or (for projects without media yet) a soft placeholder made in CSS. */
export function DeviceFrame({ project, playing }: DeviceFrameProps) {
    const { t } = useTranslation('projects');
    const reduce = useReducedMotion();
    const video = useRef<HTMLVideoElement>(null);
    const { media, status } = project;
    const name = t(`items.${project.id}.name`);

    // the recording plays only while the card is on screen (and motion is allowed)
    useEffect(() => {
        const el = video.current;
        if (!el) return;
        if (playing && !reduce) void el.play().catch(() => undefined);
        else el.pause();
    }, [playing, reduce]);

    let screen;
    if (media?.video) {
        screen = <video ref={video} src={media.video} poster={media.poster} muted loop playsInline preload="metadata" aria-label={name} />;
    } else if (media?.shots) {
        const shots = [...media.shots, media.shots[0]];
        screen = (
            <div className={styles.shots} style={{ '--n': media.shots.length } as CSSProperties}>
                {shots.map((src, i) => (
                    <img key={i} src={src} alt={i === 0 ? name : ''} loading="lazy" />
                ))}
            </div>
        );
    } else if (status === 'wip') {
        screen = (
            <div className={styles.wip} aria-hidden="true">
                <b>{project.word.charAt(0) + project.word.slice(1).toLowerCase()}</b>
                <span />
            </div>
        );
    } else {
        screen = (
            <div className={styles.next} aria-hidden="true">
                <code>
                    <b>$</b> git checkout -b next-project
                    <i />
                </code>
            </div>
        );
    }

    return (
        <div className={cx(styles.device, status === 'next' && styles.ghost)}>
            <div className={styles.bar}>
                <span className={styles.url}>
                    <Globe aria-hidden="true" />
                    {status === 'next' ? 'next-project' : hostOf(project)}
                </span>
            </div>
            <div className={styles.screen} style={{ '--ratio': media?.ratio ?? 1.6 } as CSSProperties}>
                {screen}
            </div>
        </div>
    );
}
