import { useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import { wait } from '../../../../shared/lib/wait';
import type { DemoProps } from './types';
import styles from './demos.module.css';

const PROPS = [
    { id: 'radius', css: 'border-radius', value: '16px' },
    { id: 'gradient', css: 'background', value: 'linear-gradient(…)' },
    { id: 'shadow', css: 'box-shadow', value: '0 12px 30px' },
    { id: 'motion', css: 'animation', value: 'bob 1.6s infinite' },
] as const;

type PropId = (typeof PROPS)[number]['id'];

export interface CssDemoHandle {
    /** turn every property on, one by one, then press the button */
    build: (step: number) => Promise<void>;
}

/** HTML + CSS: switch properties on and watch the button change, with its CSS below. */
export function CssDemo({ log, ref }: DemoProps<CssDemoHandle>) {
    const { t } = useTranslation('skills');
    const [on, setOn] = useState<PropId[]>([]);
    const [pressed, setPressed] = useState(0);
    const current = useRef(on);
    current.current = on;

    const toggle = (id: PropId) => {
        const enabled = !current.current.includes(id);
        const next = enabled ? [...current.current, id] : current.current.filter((p) => p !== id);
        current.current = next;
        setOn(next);
        log(`${enabled ? '+' : '−'} ${PROPS.find((p) => p.id === id)!.css}`);
    };

    const press = () => {
        setPressed((n) => n + 1);
        log('click');
    };

    useImperativeHandle(ref, () => ({
        build: async (step) => {
            for (const p of current.current) toggle(p);
            await wait(step);
            for (const p of PROPS) {
                toggle(p.id);
                await wait(step);
            }
            press();
        },
    }));

    const active = PROPS.filter((p) => on.includes(p.id));

    return (
        <div className={styles.css}>
            <div className={styles.stage}>
                <button
                    key={pressed}
                    type="button"
                    onClick={press}
                    className={cx(styles.demoBtn, pressed > 0 && styles.press, ...on.map((p) => styles[p]))}
                >
                    {t('demo.button')}
                </button>
            </div>
            <div className={styles.side}>
                <div className={styles.chips}>
                    {PROPS.map((p) => (
                        <button
                            key={p.id}
                            type="button"
                            aria-pressed={on.includes(p.id)}
                            className={cx(on.includes(p.id) && styles.on)}
                            onClick={() => toggle(p.id)}
                        >
                            {p.css}
                        </button>
                    ))}
                </div>
                <code className={styles.code}>
                    {'.btn {'}
                    {active.map((p) => (
                        <span key={p.id} className={styles.line}>
                            {'  '}
                            <span className={styles.prop}>{p.css}</span>: <span className={styles.val}>{p.value}</span>;
                        </span>
                    ))}
                    {active.length ? '\n}' : ' }'}
                </code>
            </div>
        </div>
    );
}
