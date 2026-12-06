import { useRef, useState } from 'react';
import { Reveal } from '../../shared/components/Reveal/Reveal';
import { Section } from '../../shared/components/Section/Section';
import { useInView } from '../../shared/hooks/useInView';
import { useReducedMotion } from '../../shared/hooks/useReducedMotion';
import { Statement } from './components/Statement/Statement';
import { StoryCard } from './components/StoryCard/StoryCard';
import { TraitCard } from './components/TraitCard/TraitCard';
import { TRAITS, type TraitKey } from './data/traits';
import { useCycle } from './hooks/useCycle';
import styles from './AboutSection.module.css';

export function AboutSection() {
    const reduce = useReducedMotion();
    const [active, setActive] = useState<TraitKey | null>(null);
    const cards = useRef(new Map<TraitKey, HTMLElement>());
    const flash = useRef<number | undefined>(undefined);
    const { ref: gridRef, inView } = useInView<HTMLDivElement>({ once: false, threshold: 0.2, rootMargin: '0px' });

    // one thing moves at a time: the hovered card, otherwise each card takes its turn
    const turn = useCycle(TRAITS.length, 3600, inView && active === null);
    const playing = active ?? TRAITS[turn].key;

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
            <div ref={gridRef} className={styles.grid}>
                <StoryCard active={active} onActivate={setActive} onJump={jump} />
                {TRAITS.map((trait, i) => (
                    <Reveal key={trait.id} delay={i} className={styles.cell}>
                        <TraitCard
                            ref={(el) => {
                                if (el) cards.current.set(trait.key, el);
                            }}
                            trait={trait}
                            active={active === trait.key}
                            playing={inView && playing === trait.key}
                            onActivate={setActive}
                        />
                    </Reveal>
                ))}
            </div>
        </Section>
    );
}
