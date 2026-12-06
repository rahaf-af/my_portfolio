import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../../shared/components/Reveal/Reveal';
import { Section } from '../../shared/components/Section/Section';
import { CertificateDeck } from './components/CertificateDeck/CertificateDeck';
import { CertificateModal } from './components/CertificateModal/CertificateModal';
import type { Certificate } from './data/certificates';
import styles from './CertificatesSection.module.css';

export function CertificatesSection() {
    const { t } = useTranslation('certificates');
    const [open, setOpen] = useState<Certificate | null>(null);

    return (
        <Section id="certificates" number="06" file="~/certificates">
            <h2 className={styles.title}>
                <Reveal as="div">{t('title.lead')}</Reveal>
                <Reveal as="div" delay={1} className={styles.soft}>
                    {t('title.soft')}
                </Reveal>
            </h2>
            <CertificateDeck onOpen={setOpen} />
            <CertificateModal certificate={open} onClose={() => setOpen(null)} />
        </Section>
    );
}
