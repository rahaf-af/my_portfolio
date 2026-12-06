import { Award, Clock, Flag, type LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CountUp } from '../../../../shared/components/CountUp/CountUp';
import { Reveal } from '../../../../shared/components/Reveal/Reveal';
import { CERTIFICATES } from '../../../certificates/data/certificates';
import { JOURNEY, START_YEAR } from '../../data/journey';
import styles from './JourneyStats.module.css';

interface Stat {
    id: 'stations' | 'years' | 'certificates';
    icon: LucideIcon;
    value: number;
    suffix?: string;
}

/** Three numbers under the title. Stops and years are computed, so they never go stale. */
export function JourneyStats() {
    const { t } = useTranslation('journey');
    const stats: Stat[] = [
        { id: 'stations', icon: Flag, value: JOURNEY.length },
        { id: 'years', icon: Clock, value: new Date().getFullYear() - START_YEAR, suffix: '+' },
        { id: 'certificates', icon: Award, value: CERTIFICATES.length },
    ];

    return (
        <div className={styles.stats}>
            {stats.map(({ id, icon: Icon, value, suffix }, i) => (
                <Reveal key={id} delay={i} className={styles.stat}>
                    <span className={styles.icon}>
                        <Icon aria-hidden="true" />
                    </span>
                    <b>
                        <CountUp to={value} suffix={suffix} />
                    </b>
                    <small>{t(`stats.${id}`)}</small>
                </Reveal>
            ))}
        </div>
    );
}
