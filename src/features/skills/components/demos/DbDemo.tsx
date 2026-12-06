import { useImperativeHandle, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SKILL_LAYERS } from '../../data/skills';
import type { DemoProps } from './types';
import styles from './demos.module.css';

export interface DbDemoHandle {
    run: () => void;
}

/** Databases: a real-looking SQL query; its rows (the layers of this very board) appear one by one. */
export function DbDemo({ log, ref }: DemoProps<DbDemoHandle>) {
    const { t } = useTranslation('skills');
    const [runs, setRuns] = useState(0);

    const run = () => {
        setRuns((n) => n + 1);
        log(`SELECT … → ${SKILL_LAYERS.length} rows`);
    };

    useImperativeHandle(ref, () => ({ run }));

    return (
        <div className={styles.db}>
            <div className={styles.query}>
                <code>
                    <b>SELECT</b> layer, <b>COUNT</b>(*) <b>FROM</b> skills <b>GROUP BY</b> layer;
                </code>
                <button type="button" className={styles.action} onClick={run}>
                    {t('demo.run')}
                </button>
            </div>
            <table className={styles.table}>
                <tbody key={runs}>
                    {runs > 0 &&
                        SKILL_LAYERS.map((layer, i) => (
                            <tr key={layer.id} style={{ animationDelay: `${i * 160}ms` }}>
                                <td>{layer.id}</td>
                                <td>{layer.skills.length}</td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
    );
}
