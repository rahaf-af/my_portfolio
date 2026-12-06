import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import { stamp, type Certificate } from '../../data/certificates';
import styles from './CertificateCard.module.css';

interface CertificateCardProps {
    certificate: Certificate;
    /** tilt on the table (desktop) */
    tilt: number;
    /** place in the phone deck: 0 = on top */
    depth: number;
    /** entrance order (desktop) */
    order: number;
    onOpen: () => void;
}

/** A certificate drawn like the real paper: ribbon, seal, double frame. Click to see it large. */
export function CertificateCard({ certificate, tilt, depth, order, onOpen }: CertificateCardProps) {
    const { t } = useTranslation('certificates');
    const name = t(`items.${certificate.id}.name`);

    return (
        <button
            type="button"
            className={cx(styles.card, depth > 0 && styles.under, depth > 2 && styles.hidden)}
            style={{ '--r': `${tilt}deg`, '--k': depth, '--o': order } as CSSProperties}
            onClick={onOpen}
            aria-label={t('card.open', { name })}
        >
            <span className={styles.ribbon} aria-hidden="true" />
            <span className={styles.inner}>
                <span className={styles.seal}>{certificate.seal}</span>
                <small>{t('card.kind')}</small>
                <b>{name}</b>
                <span className={styles.issuer}>{t(`items.${certificate.id}.issuer`)}</span>
            </span>
            <span className={styles.foot} aria-hidden="true">
                <span>{stamp(certificate.date)}</span>
                <span>Rahaf Fallatah</span>
            </span>
        </button>
    );
}
