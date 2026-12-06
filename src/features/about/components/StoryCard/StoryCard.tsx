import { Trans, useTranslation } from 'react-i18next';
import { Reveal } from '../../../../shared/components/Reveal/Reveal';
import type { TraitKey } from '../../data/traits';
import { Keyword } from '../Keyword/Keyword';
import styles from './StoryCard.module.css';

interface StoryCardProps {
    active: TraitKey | null;
    onActivate: (key: TraitKey | null) => void;
    onJump: (key: TraitKey) => void;
}

const PARAGRAPHS = ['p1', 'p2', 'p3'] as const;

/** «whoami»: who she is, with keywords that point at the living cards. */
export function StoryCard({ active, onActivate, onJump }: StoryCardProps) {
    const { t } = useTranslation('about');
    const keyword = (k: TraitKey) => <Keyword k={k} active={active === k} onActivate={onActivate} onJump={onJump} />;

    return (
        <article className={styles.story}>
            <span className={styles.tag}>whoami</span>
            {PARAGRAPHS.map((p, i) => (
                <Reveal as="div" key={p} delay={i} className={styles.p}>
                    <Trans
                        t={t}
                        i18nKey={`story.${p}`}
                        components={{ k1: keyword(1), k2: keyword(2), k3: keyword(3), k4: keyword(4) }}
                    />
                </Reveal>
            ))}
            <span className={styles.hint}>
                <span className={styles.mouse}>{t('story.hint')}</span>
                <span className={styles.touch}>{t('story.hintTouch')}</span>
            </span>
        </article>
    );
}
