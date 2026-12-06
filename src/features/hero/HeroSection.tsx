import { ArrowLeft, FileText } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { useSectionLink } from '../../app/layout/hooks/useSectionLink';
import { Button, LinkButton } from '../../shared/components/Button/Button';
import { ScrollCue } from '../../shared/components/ScrollCue/ScrollCue';
import { cx } from '../../shared/lib/cx';
import { HeroName } from './components/HeroName/HeroName';
import { HeroTerminal } from './components/HeroTerminal/HeroTerminal';
import { Memoji } from './components/Memoji/Memoji';
import { ResumeModal } from './components/ResumeModal/ResumeModal';
import { TypedCommand } from './components/TypedCommand/TypedCommand';
import { BOOT_COMMAND } from './data/commands';
import { useTypewriter } from './hooks/useTypewriter';
import styles from './HeroSection.module.css';

/** Once the boot command is typed: the memoji appears first, then the name, then the rest, one after another. */
const step = (s: number) => ({ '--s': s }) as CSSProperties;

export function HeroSection() {
    const { t } = useTranslation('hero');
    const onSectionClick = useSectionLink();
    const { typed, done: ready } = useTypewriter(BOOT_COMMAND);
    const [resumeOpen, setResumeOpen] = useState(false);

    return (
        <section id="top" className={cx(styles.hero, ready && styles.ready)}>
            <div className={styles.inner}>
                <div className={styles.grid}>
                    <div className={styles.text}>
                        <TypedCommand typed={typed} done={ready} />
                        <HeroName ready={ready} />

                        <p className={cx(styles.role, styles.after)} style={step(0)}>
                            <Trans t={t} i18nKey="role" components={{ ltr: <span className="ltr" /> }} />
                        </p>
                        <p className={cx(styles.lead, styles.after)} style={step(1)}>
                            <Trans t={t} i18nKey="lead" components={{ em: <em /> }} />
                        </p>

                        <div className={cx(styles.actions, styles.after)} style={step(2)}>
                            <LinkButton
                                size="lg"
                                href="/#projects"
                                onClick={onSectionClick('projects')}
                                chipIcon={<ArrowLeft className={styles.flip} />}
                            >
                                {t('cta.work')}
                            </LinkButton>
                            <Button variant="glass" size="lg" onClick={() => setResumeOpen(true)} chipIcon={<FileText />}>
                                {t('cta.resume')}
                            </Button>
                        </div>

                        <div className={styles.after} style={step(3)}>
                            <HeroTerminal onOpenResume={() => setResumeOpen(true)} />
                        </div>
                    </div>

                    <div className={cx(styles.memoji, styles.after, styles.first)}>
                        <Memoji ready={ready} />
                    </div>
                </div>

                <div className={cx(styles.after, styles.cueRow)} style={step(4)}>
                    <ScrollCue from="top" />
                </div>
            </div>

            <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        </section>
    );
}
