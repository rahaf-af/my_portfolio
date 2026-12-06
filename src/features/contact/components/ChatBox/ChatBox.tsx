import { Send } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';
import memoji from '../../../../assets/images/memoji/memoji-avatar.webp'; // the memoji without the waving hand, face centred
import { Button } from '../../../../shared/components/Button/Button';
import { useReducedMotion } from '../../../../shared/hooks/useReducedMotion';
import { cx } from '../../../../shared/lib/cx';
import { wait } from '../../../../shared/lib/wait';
import { QUESTIONS, type Answers } from '../../data/contact';
import { sendMessage } from '../../lib/sendMessage';
import styles from './ChatBox.module.css';

interface Message {
    id: number;
    from: 'me' | 'you';
    text: string;
}

type Status = 'chat' | 'sending' | 'sent' | 'failed';

/** Contact as a short conversation instead of a cold form: name → email → message, then it is sent.
 *  A hidden "website" field catches bots (people never see it, so they never fill it). */
export function ChatBox({ active }: { active: boolean }) {
    const { t } = useTranslation('contact');
    const reduce = useReducedMotion();
    const inputId = useId();
    const [messages, setMessages] = useState<Message[]>([]);
    const [step, setStep] = useState(0);
    const [typing, setTyping] = useState(false);
    const [error, setError] = useState('');
    const [shaking, setShaking] = useState(false);
    const [status, setStatus] = useState<Status>('chat');
    const [value, setValue] = useState('');
    const answers = useRef<Partial<Answers>>({});
    const honeypot = useRef<HTMLInputElement>(null);
    const input = useRef<HTMLTextAreaElement>(null);
    const log = useRef<HTMLDivElement>(null);
    const nextId = useRef(0);
    const started = useRef(false);

    const say = (from: Message['from'], text: string) => setMessages((list) => [...list, { id: nextId.current++, from, text }]);

    // she "types" for a moment, then asks question `index`
    const ask = async (index: number) => {
        setStep(index);
        setTyping(true);
        await wait(reduce ? 0 : 650);
        setTyping(false);
        say('me', t(`chat.${QUESTIONS[index].key}.q`, { name: answers.current.name ?? '' }));
        input.current?.focus({ preventScroll: true });
    };

    // the conversation starts once the card has been drawn
    useEffect(() => {
        if (!active || started.current) return;
        const timer = window.setTimeout(() => {
            started.current = true;
            void ask(0);
        }, reduce ? 0 : 600);
        return () => window.clearTimeout(timer);
    }, [active]); // eslint may suggest adding `ask`: it is intentionally left out (start once)

    // keep the latest message in view
    useEffect(() => {
        const el = log.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [messages, typing]);

    const send = async () => {
        setStatus('sending');
        try {
            // a bot filled the hidden field: pretend it worked, send nothing
            if (honeypot.current?.value) await wait(1300);
            else await Promise.all([sendMessage(answers.current as Answers, t('chat.subject')), wait(reduce ? 0 : 1300)]);
            setStatus('sent');
        } catch (cause) {
            console.error(cause);
            setStatus('failed');
        }
    };

    const onSubmit = async (event: FormEvent) => {
        event.preventDefault();
        const question = QUESTIONS[step];
        if (!question.valid(value)) {
            setError(t(`chat.${question.key}.error`));
            setShaking(true);
            return;
        }
        setError('');
        answers.current[question.key] = value.trim();
        say('you', value.trim());
        setValue('');
        if (step + 1 < QUESTIONS.length) await ask(step + 1);
        else await send();
    };

    const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
        }
    };

    const restart = () => {
        answers.current = {};
        setMessages([]);
        setStatus('chat');
        void ask(0);
    };

    const question = QUESTIONS[step];
    const done = status === 'sending' || status === 'sent';

    return (
        <div className={cx(styles.box, status === 'sending' && styles.sending, status === 'sent' && styles.done)}>
            <div className={styles.head}>
                <img src={memoji} alt="" className={styles.avatar} />
                <span>
                    <b>{t('chat.who')}</b>
                    <small>
                        <i />
                        {t('chat.online')}
                    </small>
                </span>
                <span className={styles.steps} aria-hidden="true">
                    {QUESTIONS.map((q, i) => (
                        <i key={q.key} className={i <= step || done ? styles.on : undefined} />
                    ))}
                </span>
            </div>

            <div ref={log} className={styles.log} aria-live="polite">
                {messages.map((m) => (
                    <div key={m.id} className={cx(styles.msg, styles[m.from])} dir="auto">
                        {m.text}
                    </div>
                ))}
                {typing && (
                    <div className={cx(styles.msg, styles.me, styles.typing)} aria-hidden="true">
                        <i />
                        <i />
                        <i />
                    </div>
                )}
            </div>

            {status === 'chat' && (
                <form className={cx(styles.form, shaking && styles.shake)} onSubmit={onSubmit} onAnimationEnd={() => setShaking(false)} noValidate>
                    <label className="visually-hidden" htmlFor={inputId}>
                        {t(`chat.${question.key}.label`)}
                    </label>
                    <textarea
                        ref={input}
                        id={inputId}
                        rows={'long' in question ? 3 : 1}
                        dir={'ltr' in question ? 'ltr' : 'auto'}
                        value={value}
                        onChange={(event) => setValue(event.target.value)}
                        onKeyDown={onKeyDown}
                        placeholder={t(`chat.${question.key}.placeholder`)}
                        autoComplete={question.key === 'name' ? 'name' : question.key === 'email' ? 'email' : 'off'}
                        inputMode={question.key === 'email' ? 'email' : 'text'}
                        disabled={typing}
                    />
                    {/* the trap for bots: invisible to people and to screen readers */}
                    <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className={styles.trap} />
                    <button type="submit" className={styles.send} aria-label={t('chat.send')} disabled={typing}>
                        <Send aria-hidden="true" />
                    </button>
                </form>
            )}
            <p className={styles.error} role="alert">
                {error}
            </p>

            {status === 'failed' && (
                <div className={styles.failed} role="alert">
                    <p>{t('chat.failed')}</p>
                    <Button variant="ghost" onClick={() => void send()}>
                        {t('chat.retry')}
                    </Button>
                </div>
            )}

            {status === 'sent' && (
                <div className={styles.sent}>
                    <span className={styles.plane} aria-hidden="true">
                        <Send />
                    </span>
                    <img src={memoji} alt="" className={styles.sentAvatar} />
                    <h4>{t('chat.sent.title', { name: answers.current.name ?? '' })}</h4>
                    <p>{t('chat.sent.text')}</p>
                    <Button variant="ghost" onClick={restart}>
                        {t('chat.sent.again')}
                    </Button>
                </div>
            )}
        </div>
    );
}
