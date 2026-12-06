import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import { useTheme } from '../../../../shared/theme/useTheme';
import styles from './ThemeToggle.module.css';

/** a four-point sparkle, centred on (0,0), radius 1: scaled per star */
const SPARKLE = 'M0 -1 C0.12 -0.12 0.12 -0.12 1 0 C0.12 0.12 0.12 0.12 0 1 C-0.12 0.12 -0.12 0.12 -1 0 C-0.12 -0.12 -0.12 -0.12 0 -1Z';

/** small stars (cx, cy, r) scattered on the night side */
const STARS: [number, number, number][] = [
    [58, 24, 1.1],
    [43, 8, 0.9],
    [30, 31, 0.8],
    [56, 32, 0.7],
    [34, 14, 0.7],
    [61, 5, 0.8],
    [47, 33, 0.9],
];

/** the cloud bank (cx, cy, r): puffs that rise toward the sun's side.
 *  The back layer sits behind the sun, the front layer in front of it. */
const FRONT: [number, number, number][] = [
    [3, 37, 6],
    [11, 36, 5],
    [19, 38, 6.5],
    [28, 35, 5.5],
    [37, 37, 6.5],
    [46, 33, 6],
    [55, 35, 5.5],
    [64, 31, 7],
];

const BACK: [number, number, number][] = [
    [7, 32, 5],
    [16, 31, 5],
    [24, 32, 4.5],
    [33, 29, 5.5],
    [42, 29, 5],
    [51, 26, 6.5],
    [60, 26, 5.5],
    [67, 22, 6.5],
];

const Puffs = ({ list }: { list: [number, number, number][] }) =>
    list.map(([cx, cy, r]) => <circle key={cx} cx={cx} cy={cy} r={r} />);

/** Day / night switch. Night: the moon (with craters) under a twinkling sky.
 *  Day: the sun, rising behind a soft bank of clouds. */
export function ThemeToggle() {
    const { t } = useTranslation();
    const { theme, toggleTheme } = useTheme();
    const isLight = theme === 'light';
    const label = isLight ? t('header.toDark') : t('header.toLight');
    const shade = useId(); // gradient id for the clouds' soft underside

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isLight}
            className={cx(styles.toggle, isLight && styles.light)}
            onClick={(event) => toggleTheme(event.currentTarget)}
            aria-label={label}
            title={label}
        >
            {/* night: two sparkles and a scatter of small stars */}
            <svg className={styles.stars} viewBox="0 0 66 38" aria-hidden="true">
                <g transform="translate(51 12) scale(5)">
                    <path d={SPARKLE} className={styles.s1} />
                </g>
                <g transform="translate(40 26) scale(3.4)">
                    <path d={SPARKLE} className={styles.s2} />
                </g>
                {STARS.map(([cx, cy, r], i) => (
                    <circle key={i} cx={cx} cy={cy} r={r} className={styles.dot} />
                ))}
            </svg>

            {/* soft rings of light around the moon / sun; they travel with the knob */}
            <span className={styles.halo} aria-hidden="true" />

            {/* day: the clouds behind the sun */}
            <svg className={cx(styles.clouds, styles.back)} viewBox="0 0 66 38" aria-hidden="true">
                <g>
                    <Puffs list={BACK} />
                </g>
            </svg>

            <span className={styles.knob} aria-hidden="true">
                <i />
                <i />
                <i />
            </span>

            {/* day: the clouds in front of the sun */}
            <svg className={cx(styles.clouds, styles.front)} viewBox="0 0 66 38" aria-hidden="true">
                <defs>
                    <linearGradient id={shade} x1="0" y1="27" x2="0" y2="38" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#fff" />
                        <stop offset="1" stopColor="#dbe9fb" />
                    </linearGradient>
                </defs>
                <g fill={`url(#${shade})`}>
                    <Puffs list={FRONT} />
                </g>
            </svg>
        </button>
    );
}
