import { ArrowUpRight } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import { CONTACT_WAYS } from '../../data/contact';
import { ChatBox } from '../ChatBox/ChatBox';
import styles from './ContactCard.module.css';

/** The card that appears after the launch: its border draws itself in a gradient line,
 *  then the ways to reach her and the chat fade in. */
export function ContactCard({ drawn }: { drawn: boolean }) {
    const { t } = useTranslation('contact');
    const svg = useRef<SVGSVGElement>(null);
    const rect = useRef<SVGRectElement>(null);
    const gradient = useId();

    // the border rectangle follows the card's size
    useEffect(() => {
        const el = svg.current;
        if (!el) return;
        const fit = () => {
            rect.current?.setAttribute('width', String(Math.max(0, el.clientWidth - 2)));
            rect.current?.setAttribute('height', String(Math.max(0, el.clientHeight - 2)));
        };
        fit();
        const observer = new ResizeObserver(fit);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div className={cx(styles.card, drawn && styles.drawn)}>
            <svg ref={svg} className={styles.line} aria-hidden="true">
                <defs>
                    <linearGradient id={gradient} x1="1" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#B58CFF" />
                        <stop offset="0.5" stopColor="#FF9EC4" />
                        <stop offset="1" stopColor="#B58CFF" />
                    </linearGradient>
                </defs>
                <rect ref={rect} x="1" y="1" rx="32" pathLength={1} stroke={`url(#${gradient})`} />
            </svg>

            <div className={styles.intro}>
                <h3>{t('card.title')}</h3>
                <p>{t('card.text')}</p>
                <div className={styles.ways}>
                    {CONTACT_WAYS.map(({ id, icon: Icon, href, handle }) => (
                        <a
                            key={id}
                            className={styles.way}
                            href={href}
                            {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                        >
                            <span className={styles.icon}>
                                <Icon aria-hidden="true" />
                            </span>
                            <span className={styles.text}>
                                <b>{t(`ways.${id}`)}</b>
                                <span>{handle}</span>
                            </span>
                            <ArrowUpRight className={styles.arrow} aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </div>

            <div className={styles.chat}>
                <ChatBox active={drawn} />
            </div>
        </div>
    );
}
