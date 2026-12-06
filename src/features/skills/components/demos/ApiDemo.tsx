import { useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { wait } from '../../../../shared/lib/wait';
import { LEVEL_KEY, SKILL_LAYERS } from '../../data/skills';
import type { DemoProps } from './types';
import styles from './demos.module.css';

export interface ApiDemoHandle {
    /** the request left; the server is waiting on the database */
    pending: () => void;
    /** the database answered: show the response */
    respond: () => void;
}

type State = 'idle' | 'pending' | 'done';

const BACKEND = SKILL_LAYERS.find((l) => l.id === 'backend')!.skills;

/** Server: a GET request and its JSON response, with the back-end skills inside. */
export function ApiDemo({ log, ref }: DemoProps<ApiDemoHandle>) {
    const { t } = useTranslation('skills');
    const [state, setState] = useState<State>('idle');
    const [ms, setMs] = useState(42);

    const pending = () => {
        setState('pending');
        log('GET /api/skills?layer=backend');
    };
    const respond = () => {
        setMs(30 + Math.floor(Math.random() * 30));
        setState('done');
        log('200 OK');
    };

    useImperativeHandle(ref, () => ({ pending, respond }));

    const send = async () => {
        pending();
        await wait(450);
        respond();
    };

    return (
        <div className={styles.api}>
            <div className={styles.request}>
                <span className={styles.method}>GET</span>
                <span className={styles.url}>/api/skills?layer=backend</span>
                <button type="button" className={styles.action} onClick={send}>
                    {t('demo.send')}
                </button>
            </div>
            <pre className={styles.response}>
                {state === 'idle' && <span className={styles.muted}>{t('demo.sendHint')}</span>}
                {state === 'pending' && <span className={styles.muted}>⋯ waiting for the database</span>}
                {state === 'done' && (
                    <>
                        <span className={styles.ok}>200 OK</span> · {ms}ms{'\n{\n'}
                        {BACKEND.map((s, i) => (
                            <span key={s.name}>
                                {'  '}
                                <span className={styles.key}>"{s.name}"</span>: <span className={styles.val}>"{LEVEL_KEY[s.level]}"</span>
                                {i < BACKEND.length - 1 ? ',\n' : '\n'}
                            </span>
                        ))}
                        {'}'}
                    </>
                )}
            </pre>
        </div>
    );
}
