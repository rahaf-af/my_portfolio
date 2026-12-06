import { useId } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cx } from '../../lib/cx';
import styles from './Butterfly.module.css';

/**
 * The butterfly from v1, rebuilt as a plain inline SVG from the original Lottie file
 * (src/assets/animations/butterfly.json): same shapes, same timing, no animation library.
 * It floats up and down while its wings open and close.
 * Every color comes from the theme tokens, so it follows dark / light mode.
 */
interface ButterflyProps {
    /** size and position come from the parent */
    className?: string;
    /** play the wing / float animation (default true) */
    animated?: boolean;
}

export function Butterfly({ className, animated = true }: ButterflyProps) {
    const animate = animated && !useReducedMotion();
    const id = useId(); // unique gradient ids, even if the butterfly appears twice

    return (
        <svg className={cx(styles.butterfly, className)} viewBox="0 0 110 131" aria-hidden="true" focusable="false">
            <defs>
            <linearGradient id={`${id}w1`} gradientUnits="userSpaceOnUse" x1="-22.16" y1="6.66" x2="-1.45" y2="16.25">
            <stop offset="0" className={styles.light} />
            <stop offset="0.5" className={styles.mid} />
            <stop offset="1" className={styles.edge} />
            </linearGradient>
            <linearGradient id={`${id}w2`} gradientUnits="userSpaceOnUse" x1="2.76" y1="-44.9" x2="10.76" y2="-23.9">
            <stop offset="0" className={styles.light} />
            <stop offset="0.5" className={styles.mid} />
            <stop offset="1" className={styles.edge} />
            </linearGradient>
            </defs>
            <g transform="translate(42.5 74)">
            <g>{animate && <animateTransform attributeName="transform" type="translate" values="0 0; 0 -12; 0 0" keyTimes="0; 0.4626; 1" calcMode="spline" keySplines="0.333 0 0.667 1; 0.333 0 0.667 1" dur="2.45s" repeatCount="indefinite" additive="sum" />}<g transform="rotate(539) scale(0.39 -0.39) translate(-180 -400)">
            <g transform="translate(143 482)">
            <g>{animate && <animateTransform attributeName="transform" type="scale" values="1 1; 0.866 1; 1 1" keyTimes="0; 0.4966; 1" calcMode="spline" keySplines="0.167 0.167 0.667 1; 0.333 0 0.833 0.833" dur="2.45s" repeatCount="indefinite" additive="sum" />}<g transform="scale(5) translate(-15.4 -18.6)">
            <path d="M16.47 19.51 C6.05 28.4 -14.69 22 -9.82 12.49 C-7.47 5.94 -0.09 5.54 5.7 7.09 C11.5 8.64 15.76 13.56 16.47 19.51Z" fill={`url(#${id}w1)`} />
            </g>
            </g>
            </g>
            <g transform="translate(138.79 485.72)">
            <g>{animate && <animateTransform attributeName="transform" type="scale" values="1 1; 0.866 1; 1 1" keyTimes="0; 0.4966; 1" calcMode="spline" keySplines="0.167 0.167 0.667 1; 0.333 0 0.833 0.833" dur="2.45s" repeatCount="indefinite" additive="sum" />}<g transform="scale(5) translate(-14.56 -19.34)">
            <path d="M16.47 19.57 C11.96 21.89 6.62 21.98 2.03 19.81 C-2.56 17.63 -5.87 13.45 -6.92 8.48 C-8.17 9.43 -9.19 10.76 -9.83 12.54 C-14.69 22.05 6.05 28.45 16.47 19.57Z" fill="#ffffff" fillOpacity={0.3} />
            </g>
            </g>
            </g>
            <g transform="translate(128.79 480.62)">
            <g>{animate && <animateTransform attributeName="transform" type="scale" values="1 1; 0.866 1; 1 1" keyTimes="0; 0.4966; 1" calcMode="spline" keySplines="0.167 0.167 0.667 1; 0.333 0 0.833 0.833" dur="2.45s" repeatCount="indefinite" additive="sum" />}<g transform="scale(5) translate(-12.36 -18.12)">
            <path d="M4.13 10.11 C9.55 10.99 14.18 14.52 16.47 19.51 C15.76 13.56 11.49 8.64 5.7 7.09 C1.48 5.97 -3.57 5.87 -6.92 8.42 C-8.17 9.38 -9.19 10.71 -9.83 12.49 C-10.29 13.4 -10.52 14.28 -10.55 15.12 C-9.2 13.67 -7.61 12.5 -5.88 11.63 C-2.83 10.11 0.67 9.55 4.13 10.11Z" className={styles.glint} />
            </g>
            </g>
            </g>
            <g transform="translate(151.87 473)">
            <g>{animate && <animateTransform attributeName="transform" type="scale" values="1 1; 0.866 1; 1 1" keyTimes="0; 0.4966; 1" calcMode="spline" keySplines="0.167 0.167 0.667 1; 0.333 0 0.833 0.833" dur="2.45s" repeatCount="indefinite" additive="sum" />}<g transform="scale(5) translate(-17.2 -16.8)">
            <path d="M16.34 19.57 C17.11 14.59 13.07 9.26 4.23 3.56 C-0.84 -0.99 -3 -7.95 -1.41 -14.57 C0.19 -21.19 5.29 -26.4 11.87 -28.14 C22.97 -28.94 29.3 -16.31 30.28 -5.8 C31.26 4.71 25.74 14.76 16.34 19.57Z" fill={`url(#${id}w2)`} />
            </g>
            </g>
            </g>
            <g transform="translate(133.25 372.48)">
            <g>{animate && <animateTransform attributeName="transform" type="scale" values="1 1; 0.866 1; 1 1" keyTimes="0; 0.4966; 1" calcMode="spline" keySplines="0.167 0.167 0.667 1; 0.333 0 0.833 0.833" dur="2.45s" repeatCount="indefinite" additive="sum" />}<g transform="scale(5) translate(-13.65 3.7)">
            <path d="M8.11 -26.69 C16.48 -22.64 22.4 -14.82 24.03 -5.66 C25.66 3.49 22.79 12.88 16.33 19.57 C25.74 14.76 31.26 4.71 30.28 -5.8 C29.29 -16.31 22.97 -28.94 11.87 -28.14 C10.55 -27.79 9.29 -27.3 8.11 -26.69Z" fill="#ffffff" fillOpacity={0.2} />
            </g>
            </g>
            </g>
            <g transform="translate(129.11 343.56)">
            <g>{animate && <animateTransform attributeName="transform" type="scale" values="1 1; 0.866 1; 1 1" keyTimes="0; 0.4966; 1" calcMode="spline" keySplines="0.167 0.167 0.667 1; 0.333 0 0.833 0.833" dur="2.45s" repeatCount="indefinite" additive="sum" />}<g transform="scale(5) translate(-11.62 9.69)">
            <path d="M11.11 8.8 C6.59 3.77 5.29 -3.45 7.9 -9.8 C9.74 -14.26 13.25 -17.67 17.51 -19.44 C19.89 -20.43 22.49 -20.9 25.17 -20.77 C22.06 -25.38 17.6 -28.55 11.87 -28.14 C10.55 -27.79 9.29 -27.3 8.11 -26.69 C3.38 -24.26 -0.13 -19.86 -1.41 -14.57 C-3.01 -7.95 -0.84 -0.99 4.23 3.56 C6.99 5.34 9.29 7.09 11.11 8.8Z" fill="#ffffff" fillOpacity={0.28} />
            </g>
            </g>
            </g>
            <g transform="translate(176.53 484) rotate(-6) scale(5.94) translate(85.65 -106.7)">
            <path d="M-77.5 99.5 C-77.31 99.54 -77.13 99.61 -76.97 99.7 C-76.7 99.86 -76.48 100.08 -76.32 100.34 C-76.15 100.59 -76.06 100.88 -76.04 101.17 C-76.03 101.28 -76.03 101.38 -76.04 101.48 C-76.06 101.72 -76.12 101.95 -76.22 102.17 C-76.3 102.33 -76.41 102.48 -76.53 102.61 C-77.05 103.17 -77.89 103.35 -78.67 103.07 C-79.97 106.28 -82.35 107.91 -85.79 107.97 C-88.7 109.68 -91.61 111.68 -94.52 113.96 C-94.91 113.89 -95.2 113.58 -95.26 113.2 C-95.32 112.81 -95.12 112.43 -94.77 112.26 C-91.24 110.37 -88.34 108.5 -86.09 106.65 C-85.88 106.38 -85.68 106.12 -85.47 105.85 C-85.27 105.61 -85.07 105.36 -84.86 105.11 C-84.67 104.88 -84.47 104.66 -84.27 104.43 C-84.08 104.22 -83.89 104.01 -83.69 103.81 C-83.51 103.62 -83.32 103.43 -83.12 103.24 C-82.94 103.07 -82.76 102.9 -82.57 102.74 C-82.39 102.58 -82.22 102.43 -82.03 102.29 C-81.86 102.15 -81.68 102.02 -81.5 101.9 C-81.34 101.78 -81.17 101.67 -80.99 101.56 C-80.83 101.47 -80.66 101.38 -80.49 101.29 C-80.33 101.21 -80.17 101.14 -80 101.07 C-79.94 101.05 -79.88 101.03 -79.82 101.01 C-79.81 101 -79.8 101 -79.79 100.99 C-79.77 100.97 -79.77 100.92 -79.77 100.9 C-79.76 100.86 -79.75 100.83 -79.74 100.79 C-79.72 100.72 -79.69 100.65 -79.66 100.58 C-79.6 100.44 -79.53 100.31 -79.44 100.2 C-79.43 100.19 -79.42 100.18 -79.42 100.17 C-79.24 99.94 -79.01 99.76 -78.75 99.63 C-78.71 99.61 -78.67 99.59 -78.63 99.58 C-78.28 99.44 -77.87 99.41 -77.5 99.5Z" className={styles.ink} />
            </g>
            <g transform="translate(205.3 457.81) rotate(49)">
            <g>{animate && <animateTransform attributeName="transform" type="rotate" values="0; -9; 0" keyTimes="0; 0.4966; 1" calcMode="spline" keySplines="0.167 0.167 0.667 1; 0.333 0 0.833 0.833" dur="2.45s" repeatCount="indefinite" additive="sum" />}<g transform="scale(0.59) translate(-488.8 -380.81)">
            <path transform="translate(418.28 243.79)" d="M6.55 0 C6.55 3.62 3.62 6.55 -0 6.55 C-3.62 6.55 -6.55 3.62 -6.55 0 C-6.55 -3.62 -3.62 -6.55 -0 -6.55 C3.62 -6.55 6.55 -3.62 6.55 0Z" className={styles.ink} />
            <path transform="translate(453.57 308.61)" d="M35.08 72.21 C35.08 72.21 35.05 72.21 35.05 72.21 C33.8 72.19 32.79 71.16 32.81 69.91 C32.82 69.28 33.25 6.35 8.4 -37.5 C-3.96 -59.3 -14.7 -65.14 -21.54 -66.21 C-29.09 -67.38 -33.7 -63.19 -33.75 -63.15 C-34.67 -62.3 -36.11 -62.35 -36.96 -63.27 C-37.81 -64.2 -37.76 -65.63 -36.84 -66.48 C-36.58 -66.72 -30.54 -72.21 -20.84 -70.69 C-9.46 -68.93 1.71 -58.51 12.35 -39.73 C37.81 5.2 37.36 69.32 37.35 69.96 C37.34 71.21 36.32 72.21 35.08 72.21Z" className={styles.ink} />
            </g>
            </g>
            </g>
            <g transform="translate(212.8 459.81) rotate(63)">
            <g>{animate && <animateTransform attributeName="transform" type="rotate" values="0; -7; 0" keyTimes="0; 0.4966; 1" calcMode="spline" keySplines="0.167 0.167 0.667 1; 0.333 0 0.833 0.833" dur="2.45s" repeatCount="indefinite" additive="sum" />}<g transform="scale(0.59) translate(-488.8 -380.81)">
            <path transform="translate(418.28 243.79)" d="M6.55 0 C6.55 3.62 3.62 6.55 -0 6.55 C-3.62 6.55 -6.55 3.62 -6.55 0 C-6.55 -3.62 -3.62 -6.55 -0 -6.55 C3.62 -6.55 6.55 -3.62 6.55 0Z" className={styles.ink} />
            <path transform="translate(453.57 308.61)" d="M35.08 72.21 C35.08 72.21 35.05 72.21 35.05 72.21 C33.8 72.19 32.79 71.16 32.81 69.91 C32.82 69.28 33.25 6.35 8.4 -37.5 C-3.96 -59.3 -14.7 -65.14 -21.54 -66.21 C-29.09 -67.38 -33.7 -63.19 -33.75 -63.15 C-34.67 -62.3 -36.11 -62.35 -36.96 -63.27 C-37.81 -64.2 -37.76 -65.63 -36.84 -66.48 C-36.58 -66.72 -30.54 -72.21 -20.84 -70.69 C-9.46 -68.93 1.71 -58.51 12.35 -39.73 C37.81 5.2 37.36 69.32 37.35 69.96 C37.34 71.21 36.32 72.21 35.08 72.21Z" className={styles.ink} />
            </g>
            </g>
            </g>
            </g>
            </g>
            </g>
        </svg>
    );
}
