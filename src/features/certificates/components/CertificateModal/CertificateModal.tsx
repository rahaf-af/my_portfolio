import { X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '../../../../shared/i18n/useLanguage';
import { cx } from '../../../../shared/lib/cx';
import { formatMonthLong } from '../../../../shared/lib/format';
import type { Certificate } from '../../data/certificates';
import styles from './CertificateModal.module.css';

interface CertificateModalProps {
    certificate: Certificate | null;
    onClose: () => void;
}

/** One certificate, large: the real scan when there is one, otherwise the drawn certificate.
 *  Native <dialog>: focus stays inside, Escape closes, focus returns to the card. */
export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
    const { t } = useTranslation('certificates');
    const { t: tCommon } = useTranslation();
    const { language } = useLanguage();
    const dialog = useRef<HTMLDialogElement>(null);
    const titleId = useId();
    // which scan has finished loading (a soft loader shows until then)
    const [loaded, setLoaded] = useState<string | null>(null);

    useEffect(() => {
        const el = dialog.current;
        if (!el) return;
        if (certificate && !el.open) el.showModal();
        if (!certificate && el.open) el.close();
    }, [certificate]);

    const name = certificate ? t(`items.${certificate.id}.name`) : '';

    return (
        <dialog
            ref={dialog}
            className={styles.dialog}
            aria-labelledby={titleId}
            onClose={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            {certificate && (
                <div className={styles.box}>
                    <button type="button" className={styles.close} onClick={onClose} aria-label={tCommon('actions.close')}>
                        <X aria-hidden="true" />
                    </button>
                    {certificate.image ? (
                        <figure className={cx(styles.scan, loaded === certificate.image && styles.ready)}>
                            {loaded !== certificate.image && (
                                <span className={styles.loader} role="status" aria-label={tCommon('loading')}>
                                    <i />
                                </span>
                            )}
                            <img
                                src={certificate.image}
                                alt={name}
                                onLoad={() => setLoaded(certificate.image)}
                                ref={(img) => {
                                    // already in the browser's cache: no loader at all
                                    if (img?.complete && img.naturalWidth) setLoaded(certificate.image);
                                }}
                            />
                            <figcaption id={titleId} className={styles.hidden}>
                                {name}
                            </figcaption>
                        </figure>
                    ) : (
                        <div className={styles.big}>
                            <span className={styles.seal}>{certificate.seal}</span>
                            <small>{t('card.kind')}</small>
                            <h4 id={titleId}>{name}</h4>
                            <span className={styles.to}>{t('card.awardedTo')}</span>
                            <span className={styles.name}>{t('card.name')}</span>
                            <div className={styles.meta}>
                                <span>{t(`items.${certificate.id}.issuer`)}</span>
                                <span>{formatMonthLong(certificate.date, language)}</span>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </dialog>
    );
}
