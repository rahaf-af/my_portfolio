import { useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import type { DemoProps } from './types';
import styles from './demos.module.css';

export interface ReactDemoHandle {
    like: () => void;
}

/** React: a real <LikeButton /> with its state shown right under it. */
export function ReactDemo({ log, ref }: DemoProps<ReactDemoHandle>) {
    const { t } = useTranslation('skills');
    const [likes, setLikes] = useState(0);
    const count = useRef(0);

    const like = () => {
        count.current += 1;
        setLikes(count.current);
        log(`setLikes(${count.current}) → re-render`);
    };

    useImperativeHandle(ref, () => ({ like }));

    return (
        <div className={styles.react}>
            <div className={styles.component}>
                <span className={styles.tag}>&lt;LikeButton /&gt;</span>
                <button
                    key={likes}
                    type="button"
                    className={cx(styles.like, likes > 0 && styles.liked)}
                    onClick={like}
                    aria-label={t('demo.like')}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
                    </svg>
                    <b>{likes}</b>
                </button>
            </div>
            <code className={styles.code}>
                <span className={styles.prop}>const</span> [likes, setLikes] = useState(<span className={styles.val}>{likes}</span>)
            </code>
        </div>
    );
}
