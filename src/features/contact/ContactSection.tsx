import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../../shared/components/Reveal/Reveal';
import { Section } from '../../shared/components/Section/Section';
import { useReducedMotion } from '../../shared/hooks/useReducedMotion';
import { cx } from '../../shared/lib/cx';
import { wait } from '../../shared/lib/wait';
import { ContactCard } from './components/ContactCard/ContactCard';
import { DEPLOY_COMMAND, DeployTerminal, type DeployPhase } from './components/DeployTerminal/DeployTerminal';
import { LaunchPad, type PadPhase } from './components/LaunchPad/LaunchPad';
import { Stars } from './components/Stars/Stars';
import { BUILD_LOG } from './data/contact';
import styles from './ContactSection.module.css';

/** `npm run deploy`: press the glowing core, the orbits pull in and a ring of light bursts out,
 *  then the command types itself in a terminal, a short build log prints,
 *  and the contact card draws itself with a little chat inside. */
export function ContactSection() {
    const { t } = useTranslation('contact');
    const reduce = useReducedMotion();
    const [pad, setPad] = useState<PadPhase>('idle');
    const [phase, setPhase] = useState<DeployPhase | null>(null);
    const [typed, setTyped] = useState('');
    const [lines, setLines] = useState(0);
    const [drawn, setDrawn] = useState(false);
    const busy = useRef(false);

    const launch = async () => {
        if (busy.current) return;
        busy.current = true;
        setPad('charge');
        await wait(reduce ? 0 : 650);
        setPad('burst');
        await wait(reduce ? 0 : 550);
        setPad('gone');
        setPhase('typing');
        await wait(reduce ? 0 : 300);
        for (let i = 1; i <= DEPLOY_COMMAND.length; i++) {
            setTyped(DEPLOY_COMMAND.slice(0, i));
            await wait(reduce ? 0 : 45);
        }
        await wait(reduce ? 0 : 250);
        setPhase('building');
        for (let i = 1; i <= BUILD_LOG.length; i++) {
            setLines(i);
            await wait(reduce ? 0 : 320);
        }
        setPhase('done');
        // two frames: the card is on the page before its border starts drawing
        requestAnimationFrame(() => requestAnimationFrame(() => setDrawn(true)));
    };

    const launched = phase === 'done';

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
                <LaunchPad phase={pad} onLaunch={() => void launch()} />
                {phase && <DeployTerminal phase={phase} typed={typed} lines={lines} />}
                <div className={cx(styles.slot, launched && styles.open)}>
                    <ContactCard drawn={drawn} />
                    <p className={cx(styles.live, drawn && styles.liveOn)}>● live · waiting for your message</p>
                </div>
            </div>
        </Section>
    );
}
