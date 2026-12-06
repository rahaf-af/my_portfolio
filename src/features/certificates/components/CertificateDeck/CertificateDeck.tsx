import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useInView } from '../../../../shared/hooks/useInView';
import { useLanguage } from '../../../../shared/i18n/useLanguage';
import { cx } from '../../../../shared/lib/cx';
import { formatMonthLong } from '../../../../shared/lib/format';
import { CERTIFICATES, TILTS, type Certificate } from '../../data/certificates';
import { CertificateCard } from '../CertificateCard/CertificateCard';
import styles from './CertificateDeck.module.css';

const ORDINALS = ['o1', 'o2', 'o3', 'o4', 'o5', 'o6'] as const;

/** Desktop: the certificates laid in a row, oldest first, over a rail of stations.
 *  Phones: the same cards as a deck you swipe (or step) through, one station at a time. */
export function CertificateDeck({ onOpen }: { onOpen: (certificate: Certificate) => void }) {
    const { t } = useTranslation('certificates');
    const { language, isRtl } = useLanguage();
    const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
    const [settled, setSettled] = useState(false);
    const [top, setTop] = useState(0);
    const startX = useRef<number | null>(null);
    const swiped = useRef(false);
    const n = CERTIFICATES.length;

    // after the entrance, hovering should react at once (no stagger delay).
    // The real scans start downloading now, so they are ready when a card is opened.
    useEffect(() => {
        if (!inView) return;
        CERTIFICATES.forEach(({ image }) => {
            if (image) new Image().src = image;
        });
        const timer = window.setTimeout(() => setSettled(true), 900);
        return () => window.clearTimeout(timer);
    }, [inView]);

    const go = (i: number) => setTop((i + n) % n);
    const station = (i: number) => t('station', { ordinal: ORDINALS[i] ? t(`ordinals.${ORDINALS[i]}`) : String(i + 1) });
    const date = (c: Certificate) => formatMonthLong(c.date, language);

    // phones: a horizontal swipe moves the deck (and does not open the card)
    const onPointerDown = (event: PointerEvent) => {
        startX.current = event.clientX;
    };
    const onPointerUp = (event: PointerEvent) => {
        if (startX.current === null) return;
        const dx = event.clientX - startX.current;
        startX.current = null;
        if (window.innerWidth > 900 || Math.abs(dx) < 40) return;
        // swiping toward the reading direction brings the next card
        go(top + ((dx > 0) === isRtl ? 1 : -1));
        swiped.current = true;
        window.setTimeout(() => (swiped.current = false), 50);
    };

    const current = CERTIFICATES[top];

    return (
        <>
            <div
                ref={ref}
                className={cx(styles.spread, inView && 'in', settled && 'settled')}
                style={{ '--n': n } as CSSProperties}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
            >
                {CERTIFICATES.map((certificate, i) => (
                    <CertificateCard
                        key={certificate.id}
                        certificate={certificate}
                        tilt={TILTS[i % TILTS.length]}
                        order={i}
                        depth={(i - top + n) % n}
                        onOpen={() => {
                            if (!swiped.current) onOpen(certificate);
                        }}
                    />
                ))}
            </div>

            <div className={styles.rail} style={{ '--n': n } as CSSProperties} aria-hidden="true">
                {CERTIFICATES.map((certificate, i) => (
                    <div key={certificate.id} className={styles.station}>
                        <i />
                        <b>{station(i)}</b>
                        <span>{date(certificate)}</span>
                    </div>
                ))}
            </div>

            <div className={styles.deckbar}>
                <button type="button" className={styles.step} onClick={() => go(top - 1)} aria-label={t('deck.prev')}>
                    {isRtl ? <ArrowRight aria-hidden="true" /> : <ArrowLeft aria-hidden="true" />}
                </button>
                <div className={styles.info} aria-live="polite">
                    <b>{station(top)}</b>
                    <span>
                        {t(`items.${current.id}.issuer`)} · {date(current)}
                    </span>
                    <span className={styles.dots} aria-hidden="true">
                        {CERTIFICATES.map((c, i) => (
                            <i key={c.id} className={i === top ? styles.on : undefined} />
                        ))}
                    </span>
                </div>
                <button type="button" className={styles.step} onClick={() => go(top + 1)} aria-label={t('deck.next')}>
                    {isRtl ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
                </button>
            </div>
        </>
    );
}
