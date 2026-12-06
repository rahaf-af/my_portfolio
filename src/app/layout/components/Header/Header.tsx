import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useScrollFrame } from '../../../../shared/hooks/useScrollFrame';
import { SECTIONS } from '../../../navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Brand } from '../Brand/Brand';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';
import { PipelineNav } from '../PipelineNav/PipelineNav';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import styles from './Header.module.css';

export function Header() {
    const { t } = useTranslation();
    const active = useActiveSection();
    const header = useRef<HTMLElement>(null);
    const progress = useRef<HTMLSpanElement>(null);

    useScrollFrame(() => {
        header.current?.classList.toggle(styles.scrolled, window.scrollY > 20);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        progress.current?.style.setProperty('--progress', String(ratio));
    });

    return (
        <>
            <header ref={header} className={styles.header}>
                <div className={styles.inner}>
                    <Brand />

                    <PipelineNav active={active} />

                    {/* phones and tablets: the current section instead of the full pipeline */}
                    <span className={styles.now} aria-hidden="true">
                        <i />
                        {t(`nav.${SECTIONS[active]}`)}
                    </span>

                    <div className={styles.tools}>
                        <LanguageSwitcher />
                        <ThemeToggle />
                    </div>
                </div>
            </header>
            <div className={styles.progress} aria-hidden="true">
                <span ref={progress} />
            </div>
        </>
    );
}
