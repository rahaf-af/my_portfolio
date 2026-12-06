import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import bodySrc from '../../../../assets/images/memoji/memoji-body.webp';
import handSrc from '../../../../assets/images/memoji/memoji-hand.webp';
import { useSectionLink } from '../../../../app/layout/hooks/useSectionLink';
import { useReducedMotion } from '../../../../shared/hooks/useReducedMotion';
import { cx } from '../../../../shared/lib/cx';
import { BUBBLE_MS, FIRST_GREETING_DELAY, GREETINGS } from '../../data/greetings';
import styles from './Memoji.module.css';

interface MemojiProps {
    ready: boolean;
}

/** Her memoji: the hand waves on hover, and every click says something new in a speech bubble. */
export function Memoji({ ready }: MemojiProps) {
    const { t } = useTranslation('hero');
    const reduce = useReducedMotion();
    const onSectionClick = useSectionLink();

    const [waving, setWaving] = useState(false);
    const [bubble, setBubble] = useState<{ index: number; visible: boolean }>({ index: 0, visible: false });
    const next = useRef(0);
    const hideTimer = useRef<number | undefined>(undefined);

    const wave = useCallback(() => {
        if (reduce) return;
        // restart the animation even if it is already running
        setWaving(false);
        requestAnimationFrame(() => setWaving(true));
    }, [reduce]);

    const sayHi = useCallback(() => {
        const index = next.current % GREETINGS.length;
        next.current += 1;
        setBubble({ index, visible: true });
        wave();
        window.clearTimeout(hideTimer.current);
        hideTimer.current = window.setTimeout(
            () => setBubble((b) => ({ ...b, visible: false })),
            GREETINGS[index].target ? BUBBLE_MS.withAction : BUBBLE_MS.plain,
        );
    }, [wave]);

    // first hello: a moment after she has appeared (right after the boot command)
    useEffect(() => {
        if (!ready) return;
        const timer = window.setTimeout(sayHi, reduce ? 0 : FIRST_GREETING_DELAY);
        return () => {
            window.clearTimeout(timer);
            window.clearTimeout(hideTimer.current);
        };
    }, [ready, sayHi, reduce]);

    const greeting = GREETINGS[bubble.index];

    return (
        <div className={styles.me}>
            <button
                type="button"
                className={cx(styles.button, waving && styles.waving)}
                onMouseEnter={wave}
                onClick={sayHi}
                onAnimationEnd={() => setWaving(false)}
                aria-label={t('memoji.label')}
            >
                <span className={styles.glow} aria-hidden="true" />
                <span className={styles.art}>
                    <img src={bodySrc} alt={t('memoji.alt')} width={760} height={756} fetchPriority="high" />
                    <img className={styles.hand} src={handSrc} alt="" width={760} height={756} />
                </span>
            </button>

            <div className={cx(styles.bubble, ready && bubble.visible && styles.show)} aria-live="polite">
                <span>{t(`bubble.${greeting.text}`)}</span>
                {greeting.target && greeting.cta && (
                    <a
                        className={styles.go}
                        href={`/#${greeting.target}`}
                        onClick={(event) => {
                            setBubble((b) => ({ ...b, visible: false }));
                            onSectionClick(greeting.target!)(event);
                        }}
                        tabIndex={bubble.visible ? 0 : -1}
                    >
                        {t(`bubble.${greeting.cta}`)}
                    </a>
                )}
            </div>
        </div>
    );
}
