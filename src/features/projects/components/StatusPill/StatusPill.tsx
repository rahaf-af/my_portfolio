import { useTranslation } from 'react-i18next';
import { cx } from '../../../../shared/lib/cx';
import type { ProjectStatus } from '../../data/projects';
import styles from './StatusPill.module.css';

/** Live · Building… · Queued, with a glowing dot. */
export function StatusPill({ status }: { status: ProjectStatus }) {
    const { t } = useTranslation('projects');
    return (
        <span className={cx(styles.pill, styles[status])}>
            <i aria-hidden="true" />
            {t(`status.${status}`)}
        </span>
    );
}
