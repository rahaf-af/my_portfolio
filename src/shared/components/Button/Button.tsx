import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/cx';
import styles from './Button.module.css';

type Variant = 'primary' | 'glass' | 'ghost';
type Size = 'md' | 'lg';

interface CommonProps {
    variant?: Variant;
    size?: Size;
    /** Icon shown inside the round chip at the end of the button */
    chipIcon?: ReactNode;
    /** Icon shown before the label (no chip) */
    icon?: ReactNode;
    children: ReactNode;
}

function classes(variant: Variant, size: Size, extra?: string) {
    return cx(styles.btn, styles[variant], size === 'lg' && styles.lg, extra);
}

function Content({ icon, chipIcon, children }: Pick<CommonProps, 'icon' | 'chipIcon' | 'children'>) {
    return (
        <>
            {icon}
            {children}
            {chipIcon && (
                <span className={styles.chip} aria-hidden="true">
                    {chipIcon}
                </span>
            )}
        </>
    );
}

export function Button({
    variant = 'primary',
    size = 'md',
    chipIcon,
    icon,
    children,
    className,
    type = 'button',
    ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
    return (
        <button type={type} className={classes(variant, size, className)} {...rest}>
            <Content icon={icon} chipIcon={chipIcon}>
                {children}
            </Content>
        </button>
    );
}

export function LinkButton({
    variant = 'primary',
    size = 'md',
    chipIcon,
    icon,
    children,
    className,
    ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
    return (
        <a className={classes(variant, size, className)} {...rest}>
            <Content icon={icon} chipIcon={chipIcon}>
                {children}
            </Content>
        </a>
    );
}
