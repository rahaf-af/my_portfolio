import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cx } from '../../lib/cx';
import styles from './Modal.module.css';

interface ModalProps {
    open: boolean;
    onClose: () => void;
    /** id of the heading inside the modal, for screen readers */
    labelledBy: string;
    className?: string;
    children: ReactNode;
}

/**
 * Accessible modal built on the native <dialog> element:
 * focus is trapped, Escape closes it, and focus returns to the opener.
 */
export function Modal({ open, onClose, labelledBy, className, children }: ModalProps) {
    const { t } = useTranslation();
    const dialog = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const el = dialog.current;
        if (!el) return;
        if (open && !el.open) el.showModal();
        if (!open && el.open) el.close();
    }, [open]);

    return (
        <dialog
            ref={dialog}
            className={styles.dialog}
            aria-labelledby={labelledBy}
            onClose={onClose}
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className={cx(styles.box, className)}>
                <button type="button" className={styles.close} onClick={onClose} aria-label={t('actions.close')}>
                    <X aria-hidden="true" />
                </button>
                {children}
            </div>
        </dialog>
    );
}
