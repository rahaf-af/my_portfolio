import { useTranslation } from 'react-i18next';
import { nextRender, withViewTransition } from '../lib/viewTransition';
import { DEFAULT_LANGUAGE, LANGUAGES, isLanguage, type Language } from './languages';

export function useLanguage() {
    const { i18n } = useTranslation();
    const language: Language = isLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE;

    const setLanguage = (next: Language) => {
        // wait for the new texts to be on the page before the fade, so nothing jumps
        withViewTransition(
            async () => {
                await i18n.changeLanguage(next);
                await nextRender();
            },
            { kind: 'lang' },
        );
    };

    const toggleLanguage = () => setLanguage(language === 'ar' ? 'en' : 'ar');

    return { language, dir: LANGUAGES[language].dir, isRtl: language === 'ar', setLanguage, toggleLanguage };
}
