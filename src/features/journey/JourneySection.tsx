import { useTranslation } from 'react-i18next';
import { Reveal } from '../../shared/components/Reveal/Reveal';
import { Section } from '../../shared/components/Section/Section';
import { JourneyMap } from './components/JourneyMap/JourneyMap';
import { JourneyStats } from './components/JourneyStats/JourneyStats';
import styles from './JourneySection.module.css';

export function JourneySection() {
    const { t } = useTranslation('journey');

    return (
        <Section id="journey" number="03" file="~/journey · git log">
            <h2 className={styles.title}>
                <Reveal as="div">{t('title.lead')}</Reveal>
                <Reveal as="div" delay={1} className={styles.soft}>
                    {t('title.soft')}
                </Reveal>
            </h2>
            <JourneyStats />
            <JourneyMap />
        </Section>
    );
}
