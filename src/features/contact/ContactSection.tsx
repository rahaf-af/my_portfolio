import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../../shared/components/Reveal/Reveal';
import { Section } from '../../shared/components/Section/Section';
import { useReducedMotion } from '../../shared/hooks/useReducedMotion';
import { cx } from '../../shared/lib/cx';
import { wait } from '../../shared/lib/wait';
import { BuildLog } from './components/BuildLog/BuildLog';
import { ContactCard } from './components/ContactCard/ContactCard';
import { LaunchPad, type LaunchPhase } from './components/LaunchPad/LaunchPad';
import { Stars } from './components/Stars/Stars';
import { BUILD_LOG } from './data/contact';
import styles from './ContactSection.module.css';

/** `npm run deploy`: press launch, the rocket lifts off, a short build log prints,
 *  and the contact card draws itself with a little chat inside. */
export function ContactSection() {
    const { t } = useTranslation('contact');
    const reduce = useReducedMotion();
    const [phase, setPhase] = useState<LaunchPhase>('idle');
    const [lines, setLines] = useState(0);
    const [drawn, setDrawn] = useState(false);
    const busy = useRef(false);

    const launch = async () => {
        if (busy.current) return;
        busy.current = true;
        setPhase('go');
        await wait(reduce ? 0 : 140);
        setPhase('lift');
        await wait(reduce ? 0 : 600);
        setPhase('launched');
        for (let i = 1; i <= BUILD_LOG.length; i++) {
            setLines(i);
            await wait(reduce ? 0 : 260);
        }
        // two frames: the card is on the page before its border starts drawing
        requestAnimationFrame(() => requestAnimationFrame(() => setDrawn(true)));
    };

    const launched = phase === 'launched';

    return (
        <Section id="contact" number="07" file="npm run deploy" className={styles.deploy}>
            <Stars />
            <h2 className={styles.title}>
                <Reveal as="div">{t('title.lead')}</Reveal>
                <Reveal as="div" delay={1} className={styles.soft}>
                    {t('title.soft')}
                </Reveal>
            </h2>
            <Reveal delay={2}>
                <p className={styles.sub}>{t('sub')}</p>
            </Reveal>

            <div className={styles.stage}>
                <LaunchPad phase={phase} onLaunch={() => void launch()} />
                <div className={cx(styles.slot, launched && styles.open)}>
                    <BuildLog count={lines} />
                    <ContactCard drawn={drawn} />
                    <p className={cx(styles.live, drawn && styles.liveOn)}>● live · waiting for your message</p>
                </div>
            </div>
        </Section>
    );
}
