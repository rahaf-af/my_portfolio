import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useReducedMotion } from '../../../../shared/hooks/useReducedMotion';
import { useScrollFrame } from '../../../../shared/hooks/useScrollFrame';
import { useLanguage } from '../../../../shared/i18n/useLanguage';
import { formatMonth, formatNumber } from '../../../../shared/lib/format';
import { JOURNEY, START_YEAR } from '../../data/journey';
import { useMapGeometry } from '../../hooks/useMapGeometry';
import { Compass } from '../Compass/Compass';
import { FINISH, FinishMark } from '../FinishMark/FinishMark';
import { JourneyCard, LIT as CARD_LIT } from '../JourneyCard/JourneyCard';
import { MOBILE_COMPASS, MobileCompass } from '../MobileCompass/MobileCompass';
import styles from './JourneyMap.module.css';

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * The treasure map: a curvy road with a pin at every stop. As you scroll, a light travels
 * the road, each stop lights up when it is reached, and the compass points along the road.
 * Everything that changes every frame is written straight to the DOM (no re-render per scroll).
 */
export function JourneyMap() {
    const { t } = useTranslation('journey');
    const { language } = useLanguage();
    const reduce = useReducedMotion();

    const map = useRef<HTMLDivElement>(null);
    const rows = useRef<Array<HTMLDivElement | null>>([]);
    const cards = useRef<Array<HTMLElement | null>>([]);
    const pins = useRef<Array<SVGGElement | null>>([]);
    const links = useRef<Array<SVGPathElement | null>>([]);
    const flag = useRef<HTMLSpanElement>(null);
    const road = useRef<SVGPathElement>(null);
    const traveler = useRef<HTMLDivElement>(null);
    const needle = useRef<SVGGElement>(null);
    const needleSmall = useRef<SVGGElement>(null);
    const pill = useRef<HTMLButtonElement>(null);
    const finish = useRef<HTMLAnchorElement>(null);
    const lastReached = useRef(-1);

    const geometry = useMapGeometry({ map, rows, cards, flag });
    const [progress, setProgress] = useState({ reached: 0, arrived: false });

    useScrollFrame(() => {
        const box = map.current?.getBoundingClientRect();
        const path = road.current;
        if (!box || !path || !geometry) return;

        const vh = window.innerHeight;
        const line = vh * 0.6 - box.top;
        const { start, end, stations } = geometry;
        const f = reduce ? 1 : clamp((line - start.y) / (end.y - start.y));
        const length = path.getTotalLength();

        path.style.strokeDashoffset = String(1 - f);

        let reached = 0;
        stations.forEach((s, i) => {
            const on = line >= s.y - 4;
            if (on) reached = i + 1;
            pins.current[i]?.classList.toggle(styles.lit, on);
            links.current[i]?.classList.toggle(styles.lit, on);
            cards.current[i]?.classList.toggle(CARD_LIT, on);
        });

        // the light on the road, and the needle pointing where the road goes next
        const here = path.getPointAtLength(f * length);
        const ahead = path.getPointAtLength(Math.min(length, f * length + 6));
        const arrived = f > 0.995;
        traveler.current?.style.setProperty('transform', `translate(${here.x}px, ${here.y}px) translate(-50%, -50%)`);
        traveler.current?.classList.toggle(styles.on, f > 0.002 && !arrived);
        const angle = arrived ? 0 : (Math.atan2(ahead.y - here.y, ahead.x - here.x) * 180) / Math.PI + 90;
        needle.current?.setAttribute('transform', `rotate(${angle} 32 32)`);
        needleSmall.current?.setAttribute('transform', `rotate(${angle} 32 32)`);

        // the phone pill lives only while the journey is on screen
        const section = map.current?.closest('section')?.getBoundingClientRect();
        const inJourney = !!section && section.top < vh * 0.6 && section.bottom > vh * 0.4;
        pill.current?.classList.toggle(MOBILE_COMPASS.on, inJourney && geometry.small);

        // a new stop: bump the pill, update the labels (the only re-render while scrolling)
        if (reached !== lastReached.current) {
            if (lastReached.current >= 0 && pill.current) {
                pill.current.classList.remove(MOBILE_COMPASS.bump);
                void pill.current.offsetWidth;
                pill.current.classList.add(MOBILE_COMPASS.bump);
            }
            lastReached.current = reached;
        }
        setProgress((p) => (p.reached === reached && p.arrived === arrived ? p : { reached, arrived }));

        const mark = finish.current;
        if (mark) {
            if (arrived && !mark.classList.contains(FINISH.lit)) {
                mark.classList.add(FINISH.lit, FINISH.burst);
                window.setTimeout(() => mark.classList.remove(FINISH.burst), 1200);
            } else if (!arrived) mark.classList.remove(FINISH.lit);
        }
    });

    const scrollTo = (el: Element | null | undefined) => el?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    const nextStop = () => scrollTo(cards.current[progress.reached] ?? finish.current);
    const hover = (i: number, on: boolean) => pins.current[i]?.classList.toggle(styles.hot, on);

    const total = JOURNEY.length;
    const n = formatNumber(progress.reached, language);
    const current = progress.reached ? t(`entries.${JOURNEY[progress.reached - 1].id}.short`) : '';
    const label = progress.arrived
        ? t('compass.arrived')
        : progress.reached
          ? t('compass.station', { n, total: formatNumber(total, language) })
          : t('compass.start');
    const smallLabel = progress.arrived
        ? t('compass.mobileArrived')
        : progress.reached
          ? t('compass.mobileStation', { n, name: current })
          : t('compass.tapStart');

    const small = geometry?.small ?? false;
    const R = small ? 16 : 22;
    const iconSize = small ? 14 : 19;

    return (
        <>
            <div ref={map} className={styles.map}>
                {geometry && (
                    <svg className={styles.svg} aria-hidden="true">
                        <path d={geometry.road} className={styles.glow} style={{ strokeWidth: small ? 13 : 22 }} />
                        <path d={geometry.road} className={styles.trail} />
                        {geometry.stations.map((s, i) => (
                            <path
                                key={`link-${i}`}
                                ref={(el) => {
                                    links.current[i] = el;
                                }}
                                d={`M${s.x} ${s.y} H${s.linkX}`}
                                className={styles.link}
                            />
                        ))}
                        <path ref={road} d={geometry.road} pathLength={1} className={styles.road} />
                    </svg>
                )}

                {geometry && (
                    <svg className={styles.pins}>
                        {geometry.stations.map((s, i) => {
                            const entry = JOURNEY[i];
                            const Icon = entry.icon;
                            return (
                                <g
                                    key={entry.id}
                                    ref={(el) => {
                                        pins.current[i] = el;
                                    }}
                                    className={styles.pin}
                                    transform={`translate(${s.x} ${s.y})`}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={`${t(`entries.${entry.id}.title`)} · ${t(`entries.${entry.id}.place`)}`}
                                    onClick={() => scrollTo(cards.current[i])}
                                    onKeyDown={(event) => {
                                        if (event.key === 'Enter' || event.key === ' ') {
                                            event.preventDefault();
                                            scrollTo(cards.current[i]);
                                        }
                                    }}
                                >
                                    <circle r={R + 6} className={styles.halo} />
                                    <circle r={R + 6} className={styles.ring} />
                                    <circle r={R} className={styles.disc} />
                                    <Icon x={-iconSize / 2} y={-iconSize / 2} width={iconSize} height={iconSize} className={styles.icon} />
                                    {!small && (
                                        <g className={styles.year} transform={`translate(0 ${-(R + 26)})`}>
                                            <rect x={-38} y={-12} width={76} height={24} rx={12} />
                                            <text y={4.5} textAnchor="middle">
                                                {formatMonth(entry.start)}
                                            </text>
                                        </g>
                                    )}
                                </g>
                            );
                        })}
                    </svg>
                )}

                <Compass needleRef={needle} label={label} ariaLabel={t('compass.label')} onClick={nextStop} />
                <div ref={traveler} className={styles.traveler} aria-hidden="true" />
                <span
                    ref={flag}
                    className={styles.flag}
                    style={geometry ? { left: geometry.flag.x, top: geometry.flag.y } : undefined}
                >
                    {t('start', { year: formatNumber(START_YEAR, language) })}
                </span>

                <div className={styles.rows}>
                    {JOURNEY.map((entry, i) => (
                        <div
                            key={entry.id}
                            ref={(el) => {
                                rows.current[i] = el;
                            }}
                            className={styles.row}
                        >
                            <JourneyCard
                                ref={(el) => {
                                    cards.current[i] = el;
                                }}
                                entry={entry}
                                index={i}
                                onHover={(on) => hover(i, on)}
                            />
                        </div>
                    ))}
                </div>

                {geometry && <FinishMark ref={finish} x={geometry.end.x} y={geometry.end.y} />}
            </div>

            <MobileCompass ref={pill} needleRef={needleSmall} label={smallLabel} ariaLabel={t('compass.label')} onClick={nextStop} />
        </>
    );
}
