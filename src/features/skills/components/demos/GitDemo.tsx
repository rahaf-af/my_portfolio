import { useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import type { DemoProps } from './types';
import styles from './demos.module.css';

const MESSAGES = ['feat: hero section', 'fix: rtl spacing', 'style: dark mode', 'feat: contact chat', 'perf: lazy images'];
const TOTAL = MESSAGES.length + 1; // the last step is the push

export interface GitDemoHandle {
    /** commit, commit, …, push. Returns true once deployed. */
    step: () => boolean;
    reset: () => void;
    done: () => boolean;
}

const hash = () => Math.random().toString(16).slice(2, 9);

/** Tools: every click is a commit on a little git graph; the last one pushes to Netlify. */
export function GitDemo({ log, ref }: DemoProps<GitDemoHandle>) {
    const { t } = useTranslation('skills');
    const [log3, setLog3] = useState<Array<{ hash?: string; text: string }>>([]);
    const count = useRef(0);
    const [, force] = useState(0);

    const reset = () => {
        count.current = 0;
        setLog3([]);
        force((n) => n + 1);
    };

    const step = () => {
        if (count.current >= TOTAL) {
            reset();
            return false;
        }
        count.current += 1;
        const deployed = count.current === TOTAL;
        const entry = deployed ? { text: 'deployed to Netlify ✓' } : { hash: hash(), text: MESSAGES[count.current - 1] };
        setLog3((prev) => [entry, ...prev].slice(0, 3));
        log(deployed ? 'push → Netlify · deployed ✓' : `commit · ${entry.text}`);
        force((n) => n + 1);
        return deployed;
    };

    useImperativeHandle(ref, () => ({ step, reset, done: () => count.current >= TOTAL }));

    const n = Math.min(count.current, MESSAGES.length);
    const x = (k: number) => 24 + k * 56;
    const deployed = count.current >= TOTAL;

    return (
        <div className={styles.git}>
            <div className={styles.gitTop}>
                <svg viewBox="0 0 300 56" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
                    {n > 1 && <path d={`M${x(0)} 36 H${x(n - 1)}`} className={styles.trunk} />}
                    {n >= 3 && (
                        <path
                            d={`M${x(1)} 36 C${x(1) + 24} 36 ${x(1) + 12} 12 ${x(2)} 12${n >= 4 ? ` C${x(2) + 34} 12 ${x(3) - 12} 36 ${x(3)} 36` : ''}`}
                            className={cx(styles.trunk, styles.branch)}
                        />
                    )}
                    {Array.from({ length: n }, (_, k) => (
                        <circle key={k} cx={x(k)} cy={k === 2 ? 12 : 36} r={7} className={cx(k === 2 && styles.branchDot)} />
                    ))}
                </svg>
                <button type="button" className={styles.action} onClick={step}>
                    {deployed ? t('demo.again') : count.current === MESSAGES.length ? 'git push 🚀' : 'git commit'}
                </button>
            </div>
            <div className={styles.gitLog}>
                {log3.length === 0 && <span className={styles.muted}>{t('demo.gitHint')}</span>}
                {log3.map((e, i) => (
                    <div key={`${e.text}-${i}`}>
                        {e.hash ? <b>{e.hash}</b> : <span className={styles.ok}>✓</span>} {e.text}
                    </div>
                ))}
            </div>
        </div>
    );
}
