import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import { Butterfly } from '../../../../shared/components/Butterfly/Butterfly';
import styles from './HeroName.module.css';

interface HeroNameProps {
    /** words appear once the boot command finished typing */
    ready: boolean;
}

/** «أهلاً، أنا رهف»: each word rises out of a blur, the name gets the gradient. */
export function HeroName({ ready }: HeroNameProps) {
    const { t } = useTranslation('hero');
    const delay = (i: number) => ({ '--c': i * 3 }) as CSSProperties;

    return (
        <h1 className={cx(styles.name, ready && styles.ready)} aria-label={t('name.label')}>
            <span className={styles.word} style={delay(0)} aria-hidden="true">
                {t('name.hello')}
            </span>{' '}
            <span className={styles.word} style={delay(1)} aria-hidden="true">
                {t('name.iam')}
            </span>{' '}
            <span className={styles.anchor}>
                <span className={cx(styles.word, styles.me)} style={delay(2)} aria-hidden="true">
                    {t('name.me')}
                </span>
                <span className={styles.flutter}>
                    <Butterfly className={styles.butterfly} />
                </span>
            </span>
        </h1>
    );
}
