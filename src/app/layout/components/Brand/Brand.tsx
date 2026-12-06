import { useTranslation } from 'react-i18next';
import { Butterfly } from '../../../../shared/components/Butterfly/Butterfly';
import { useSectionLink } from '../../hooks/useSectionLink';
import styles from './Brand.module.css';

/** Logo: the butterfly mark + the name. The wings flap when you hover it. */
export function Brand() {
    const { t } = useTranslation();
    const onSectionClick = useSectionLink();

    return (
        <a className={styles.brand} href="/#top" onClick={onSectionClick('top')} aria-label={t('brand')}>
            <span className={styles.mark} aria-hidden="true">
                <Butterfly className={styles.butterfly} animated={false} />
            </span>
            <span className={styles.name} aria-hidden="true">
                <b>{t('brandFirst')}</b>
                <span>{t('brandLast')}</span>
            </span>
        </a>
    );
}
