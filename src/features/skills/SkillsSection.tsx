import { useTranslation } from 'react-i18next';
import { Reveal } from '../../shared/components/Reveal/Reveal';
import { Section } from '../../shared/components/Section/Section';
import { SkillBoard } from './components/SkillBoard/SkillBoard';
import styles from './SkillsSection.module.css';

export function SkillsSection() {
    const { t } = useTranslation('skills');

    return (
        <Section id="skills" number="04" file="~/skills">
            <h2 className={styles.title}>
                <Reveal as="div">{t('title.lead')}</Reveal>
                <Reveal as="div" delay={1} className={styles.soft}>
                    {t('title.soft')}
                </Reveal>
            </h2>
            <Reveal delay={2}>
                <SkillBoard />
            </Reveal>
        </Section>
    );
}
