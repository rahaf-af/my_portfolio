import { Download, Eye } from 'lucide-react';
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { LinkButton } from '../../../../shared/components/Button/Button';
import { Modal } from '../../../../shared/components/Modal/Modal';
import { RESUMES } from '../../data/resumes';
import styles from './ResumeModal.module.css';

interface ResumeModalProps {
    open: boolean;
    onClose: () => void;
}

/** Two resume versions: view in a new tab or download. */
export function ResumeModal({ open, onClose }: ResumeModalProps) {
    const { t } = useTranslation('hero');
    const titleId = useId();

    return (
        <Modal open={open} onClose={onClose} labelledBy={titleId}>
            <span className={styles.label}>~/resume</span>
            <h2 id={titleId} className={styles.title}>
                {t('resume.title')}
            </h2>
            <p className={styles.subtitle}>{t('resume.subtitle')}</p>

            <div className={styles.grid}>
                {RESUMES.map(({ id, file, icon: Icon, tags }) => (
                    <article key={id} className={styles.card}>
                        <span className={styles.icon}>
                            <Icon aria-hidden="true" />
                        </span>
                        <h3>{t(`resume.${id}.title`)}</h3>
                        <p>{t(`resume.${id}.text`)}</p>
                        <div className={styles.tags}>
                            {tags.map((tag) => (
                                <span key={tag}>{tag}</span>
                            ))}
                        </div>
                        <div className={styles.actions}>
                            <LinkButton variant="ghost" href={file} target="_blank" rel="noreferrer" icon={<Eye aria-hidden="true" />}>
                                {t('resume.view')}
                            </LinkButton>
                            <LinkButton href={file} download icon={<Download aria-hidden="true" />}>
                                {t('resume.download')}
                            </LinkButton>
                        </div>
                    </article>
                ))}
            </div>
        </Modal>
    );
}
