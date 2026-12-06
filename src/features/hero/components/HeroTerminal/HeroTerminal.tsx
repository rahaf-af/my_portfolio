import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { scrollToSection } from '../../../../shared/lib/scrollToSection';
import { useTheme } from '../../../../shared/theme/useTheme';
import { EXTRA_COMMANDS, SECTION_COMMANDS, SUGGESTED_COMMANDS } from '../../data/commands';
import styles from './HeroTerminal.module.css';

interface HeroTerminalProps {
    onOpenResume: () => void;
}

/** A tiny shell in the hero: `help`, section names, `theme`, `whoami`, `cv`… */
export function HeroTerminal({ onOpenResume }: HeroTerminalProps) {
    const { t } = useTranslation('hero');
    const { theme, setTheme } = useTheme();
    const inputId = useId();
    const [value, setValue] = useState('');
    const [output, setOutput] = useState<ReactNode>(null);

    const ok = (text: ReactNode) => (
        <>
            <span className={styles.ok}>✓</span> {text}
        </>
    );

    const go = (label: string) => (
        <>
            <span className={styles.ok}>→</span> {label}
        </>
    );

    const run = (raw: string) => {
        const command = raw.trim().toLowerCase();
        if (!command) return;

        if (command === 'help') {
            const all = [...Object.keys(SECTION_COMMANDS).filter((c) => c !== 'work'), ...EXTRA_COMMANDS];
            setOutput(
                all.map((c, i) => (
                    <span key={c}>
                        {i > 0 && ' · '}
                        <span className={styles.accent}>{c}</span>
                    </span>
                )),
            );
            return;
        }

        if (command === 'cv' || command === 'resume') {
            setOutput(go('resume'));
            onOpenResume();
            return;
        }

        if (command === 'whoami') {
            setOutput(<span dir="auto">{t('terminal.whoami')}</span>);
            return;
        }

        if (command === 'theme' || command === 'theme light' || command === 'theme dark') {
            const next = command === 'theme' ? (theme === 'light' ? 'dark' : 'light') : command.endsWith('light') ? 'light' : 'dark';
            setTheme(next);
            setOutput(ok(t('terminal.themeUpdated')));
            return;
        }

        if (command === 'sudo hire rahaf') {
            setOutput(
                <>
                    <span className={styles.ok}>{t('terminal.granted')} ✓</span> → contact
                </>,
            );
            window.setTimeout(() => scrollToSection('contact'), 500);
            return;
        }

        const section = SECTION_COMMANDS[command];
        if (section) {
            setOutput(go(command));
            window.setTimeout(() => scrollToSection(section), 300);
            return;
        }

        setOutput(
            <>
                <span className={styles.error}>{t('terminal.notFound')}</span> {command} · {t('terminal.try')}{' '}
                <span className={styles.accent}>help</span>
            </>,
        );
    };

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        run(value);
        setValue('');
    };

    return (
        <div className={styles.terminal}>
            <form className={styles.prompt} onSubmit={onSubmit} autoComplete="off">
                <label htmlFor={inputId}>~/rahaf $</label>
                <input
                    id={inputId}
                    value={value}
                    onChange={(event) => setValue(event.target.value)}
                    spellCheck={false}
                    placeholder={t('terminal.placeholder')}
                    aria-label={t('terminal.label')}
                />
            </form>
            <div className={styles.chips}>
                {SUGGESTED_COMMANDS.map((command) => (
                    <button key={command} type="button" onClick={() => run(command)}>
                        {command}
                    </button>
                ))}
            </div>
            <div className={styles.output} aria-live="polite">
                {output}
            </div>
        </div>
    );
}
