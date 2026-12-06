import 'i18next';
import type { resources } from './resources';

/* Typed keys: t('hero:role') autocompletes and typos fail the build. */
declare module 'i18next' {
    interface CustomTypeOptions {
        defaultNS: 'common';
        resources: (typeof resources)['ar'];
    }
}
