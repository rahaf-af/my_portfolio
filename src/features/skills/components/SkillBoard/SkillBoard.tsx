import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from '../../../../shared/hooks/useInView';
import { useReducedMotion } from '../../../../shared/hooks/useReducedMotion';
import { wait } from '../../../../shared/lib/wait';
import { SKILL_LAYERS, type LayerId } from '../../data/skills';
import { useStackConsole, type LogFn } from '../../hooks/useStackConsole';
import { flyOrb } from '../../lib/flyOrb';
import { ApiDemo, type ApiDemoHandle } from '../demos/ApiDemo';
import { CssDemo, type CssDemoHandle } from '../demos/CssDemo';
import { DbDemo, type DbDemoHandle } from '../demos/DbDemo';
import { GitDemo, type GitDemoHandle } from '../demos/GitDemo';
import { ReactDemo, type ReactDemoHandle } from '../demos/ReactDemo';
import { LayerCard, type CardState } from '../LayerCard/LayerCard';
import { StackConsole } from '../StackConsole/StackConsole';
import styles from './SkillBoard.module.css';

const MOBILE = '(max-width: 900px)';
const isMobile = () => window.matchMedia(MOBILE).matches;

/** The five layers on one board, plus the console. «Send a request» walks a request
 *  through the whole stack: button → component → API → database → back → deploy. */
export function SkillBoard() {
    const { t } = useTranslation('skills');
    const reduced = useReducedMotion();
    const { lines, log, clear } = useStackConsole();
    const { ref: boardRef, inView } = useInView<HTMLDivElement>({ threshold: 0.35 });

    const [running, setRunning] = useState(false);
    const [ranOnce, setRanOnce] = useState(false);
    const [active, setActive] = useState<LayerId | null>(null);
    const [done, setDone] = useState<LayerId[]>([]);

    const css = useRef<CssDemoHandle>(null);
    const react = useRef<ReactDemoHandle>(null);
    const api = useRef<ApiDemoHandle>(null);
    const db = useRef<DbDemoHandle>(null);
    const git = useRef<GitDemoHandle>(null);
    const icons = useRef<Partial<Record<LayerId, HTMLSpanElement | null>>>({});
    const cards = useRef<Partial<Record<LayerId, HTMLElement | null>>>({});
    const overlay = useRef<SVGSVGElement>(null);
    const busy = useRef(false);

    // one logger per layer, so each demo only says what happened
    const loggers = useMemo(
        () => Object.fromEntries(SKILL_LAYERS.map((layer, i) => [layer.id, ((text) => log(i, text)) as LogFn])) as Record<LayerId, LogFn>,
        [log],
    );

    const run = useCallback(async () => {
        if (busy.current) return;
        busy.current = true;
        setRunning(true);
        setDone([]);
        clear();
        git.current?.reset();

        const mobile = isMobile();
        const fast = reduced;
        let at: LayerId = 'core';

        const go = async (to: LayerId) => {
            const fromIcon = icons.current[at];
            const toIcon = icons.current[to];
            setDone((d) => (d.includes(at) ? d : [...d, at]));
            if (mobile) {
                setActive(to);
                cards.current[to]?.scrollIntoView({ behavior: fast ? 'auto' : 'smooth', block: 'center' });
                await wait(fast ? 150 : 750);
            } else if (!fast && overlay.current && fromIcon && toIcon) {
                setActive(null);
                await flyOrb(overlay.current, fromIcon, toIcon, { path: styles.path, orb: styles.orb, ring: styles.ring });
                setActive(to);
            } else {
                setActive(to);
            }
            at = to;
        };

        setActive('core');
        if (mobile) {
            cards.current.core?.scrollIntoView({ behavior: fast ? 'auto' : 'smooth', block: 'center' });
            await wait(600);
        }
        await css.current?.build(fast ? 80 : 260);
        await wait(fast ? 100 : 400);

        await go('frameworks');
        react.current?.like();
        await wait(fast ? 100 : 500);

        await go('backend');
        api.current?.pending();
        await wait(fast ? 100 : 400);

        await go('databases');
        db.current?.run();
        await wait(fast ? 200 : 950);

        await go('backend');
        api.current?.respond();
        await wait(fast ? 100 : 600);

        await go('frameworks');
        react.current?.like();
        await wait(fast ? 100 : 500);

        await go('tools');
        while (!git.current?.step()) await wait(fast ? 60 : 380);
        await wait(fast ? 100 : 500);

        setDone(SKILL_LAYERS.map((l) => l.id));
        setActive(null);
        log(-1, t('run.done'));
        setRunning(false);
        setRanOnce(true);
        busy.current = false;
    }, [clear, log, reduced, t]);

    // the first time the board is well on screen (desktop only), run it once by itself
    const autoRan = useRef(false);
    useEffect(() => {
        if (!inView || autoRan.current || isMobile() || reduced) return;
        autoRan.current = true;
        const timer = window.setTimeout(run, 500);
        return () => window.clearTimeout(timer);
    }, [inView, reduced, run]);

    const stateOf = (id: LayerId): CardState => {
        if (active === id) return 'active';
        if (running && active) return 'dimmed';
        return done.includes(id) ? 'done' : 'idle';
    };

    const demoFor = (id: LayerId) => {
        switch (id) {
            case 'core':
                return <CssDemo ref={css} log={loggers.core} />;
            case 'frameworks':
                return <ReactDemo ref={react} log={loggers.frameworks} />;
            case 'backend':
                return <ApiDemo ref={api} log={loggers.backend} />;
            case 'databases':
                return <DbDemo ref={db} log={loggers.databases} />;
            case 'tools':
                return <GitDemo ref={git} log={loggers.tools} />;
        }
    };

    const last = lines[lines.length - 1];

    return (
        <div ref={boardRef} className={styles.board}>
            {SKILL_LAYERS.map((layer) => (
                <LayerCard
                    key={layer.id}
                    layer={layer}
                    state={stateOf(layer.id)}
                    iconRef={(el) => {
                        icons.current[layer.id] = el;
                    }}
                    cardRef={(el) => {
                        cards.current[layer.id] = el;
                    }}
                >
                    {demoFor(layer.id)}
                </LayerCard>
            ))}

            <StackConsole lines={lines} running={running} ranOnce={ranOnce} onRun={run} onClear={clear} />

            <svg ref={overlay} className={styles.overlay} aria-hidden="true" />

            {/* on phones the console is far below: show the last line as a toast while running */}
            {running && last && (
                <div className={styles.toast} aria-hidden="true">
                    {last.layer >= 0 && <b style={{ color: SKILL_LAYERS[last.layer].accent }}>{SKILL_LAYERS[last.layer].tag}</b>}
                    <span>{last.text}</span>
                </div>
            )}
        </div>
    );
}
