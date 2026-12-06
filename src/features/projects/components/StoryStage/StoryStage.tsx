import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../../../shared/i18n/useLanguage';
import { cx } from '../../../../shared/lib/cx';
import { hostOf, type StoryProject } from '../../data/projects';
import styles from './StoryStage.module.css';

/** The project's story in a few steps: tabs, a short text, and the real screen for each step.
 *  Arrow keys move between steps too. */
export function StoryStage({ project }: { project: StoryProject }) {
    const { t } = useTranslation('projects');
    const { isRtl } = useLanguage();
    const [index, setIndex] = useState(0);
    const panelId = useId();
    const steps = project.story;
    const step = steps[index];
    const go = (i: number) => setIndex((i + steps.length) % steps.length);

    useEffect(() => {
        const onKey = (event: KeyboardEvent) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            if (/INPUT|TEXTAREA|SELECT/.test((event.target as HTMLElement).tagName)) return;
            // "forward" is to the left in Arabic, to the right in English
            const forward = (event.key === 'ArrowLeft') === isRtl;
            setIndex((i) => (i + (forward ? 1 : -1) + steps.length) % steps.length);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [isRtl, steps.length]);

    const text = (field: 'tab' | 'title' | 'text', key = step.key) => t(`story.${project.id}.steps.${key}.${field}`);

    return (
        <>
            <div className={styles.tabs} role="tablist" aria-label={t('story.steps')}>
                {steps.map((s, i) => (
                    <button
                        key={s.key}
                        type="button"
                        role="tab"
                        aria-selected={i === index}
                        aria-controls={panelId}
                        className={styles.tab}
                        onClick={() => go(i)}
                    >
                        <b>{String(i + 1).padStart(2, '0')}</b>
                        {text('tab', s.key)}
                    </button>
                ))}
            </div>

            <div id={panelId} role="tabpanel" className={styles.stage}>
                <div key={step.key} className={styles.text}>
                    <h3>{text('title')}</h3>
                    <p>{text('text')}</p>
                    <div className={styles.arrows}>
                        <button type="button" onClick={() => go(index - 1)} aria-label={t('story.prev')}>
                            {isRtl ? <ArrowRight aria-hidden="true" /> : <ArrowLeft aria-hidden="true" />}
                        </button>
                        <button type="button" onClick={() => go(index + 1)} aria-label={t('story.next')}>
                            {isRtl ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
                        </button>
                    </div>
                </div>

                <div className={cx(styles.frame, step.phone && styles.phoneStage)}>
                    {step.phone ? (
                        <div className={styles.phone}>
                            <img key={step.key} src={step.image} alt={text('title')} />
                        </div>
                    ) : (
                        <div className={styles.browser}>
                            <div className={styles.urlbar}>
                                <span>
                                    {hostOf(project)}
                                    <b>{step.path}</b>
                                </span>
                            </div>
                            <img key={step.key} src={step.image} alt={text('title')} />
                        </div>
                    )}
                </div>
            </div>

            {/* the next screens load in the background, so switching steps is instant */}
            <div hidden>
                {steps.map((s) => (
                    <link key={s.key} rel="prefetch" as="image" href={s.image} />
                ))}
            </div>
        </>
    );
}
