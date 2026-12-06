import { useRef, useState } from 'react';
import { Reveal } from '../../shared/components/Reveal/Reveal';
import { Section } from '../../shared/components/Section/Section';
import { useReducedMotion } from '../../shared/hooks/useReducedMotion';
import { Statement } from './components/Statement/Statement';
import { StoryCard } from './components/StoryCard/StoryCard';
import { TraitCard } from './components/TraitCard/TraitCard';
import { TRAITS, type TraitKey } from './data/traits';
import styles from './AboutSection.module.css';

export function AboutSection() {
    const reduce = useReducedMotion();
    const [active, setActive] = useState<TraitKey | null>(null);
    const cards = useRef(new Map<TraitKey, HTMLElement>());
    const flash = useRef<number | undefined>(undefined);

    // clicking a word (or tapping on a phone): bring its card into view and light it for a moment
    const jump = (key: TraitKey) => {
        cards.current.get(key)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
        setActive(key);
        window.clearTimeout(flash.current);
        flash.current = window.setTimeout(() => setActive(null), 1600);
    };

    return (
        <Section id="about" number="02" file="about-me.md">
            <Statement />
            <div className={styles.grid}>
                <StoryCard active={active} onActivate={setActive} onJump={jump} />
                {TRAITS.map((trait, i) => (
                    <Reveal key={trait.id} delay={i} className={styles.cell}>
                        <TraitCard
                            ref={(el) => {
                                if (el) cards.current.set(trait.key, el);
                            }}
                            trait={trait}
                            index={i}
                            active={active === trait.key}
                            onActivate={setActive}
                        />
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
