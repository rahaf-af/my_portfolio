import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LANGUAGE, LANGUAGES, LANGUAGE_STORAGE_KEY, isLanguage, type Language } from './languages';
import { DEFAULT_NAMESPACE, NAMESPACES, resources } from './resources';

function readSavedLanguage(): Language {
    try {
        const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
        if (isLanguage(saved)) return saved;
    } catch {
        /* storage unavailable */
    }
    return DEFAULT_LANGUAGE;
}

/** Keeps <html lang/dir> and the saved choice in sync with the active language. */
function syncDocument(language: string) {
    if (!isLanguage(language)) return;
    const root = document.documentElement;
    root.lang = language;
    root.dir = LANGUAGES[language].dir;
    try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
        /* storage unavailable */
    }
}

void i18n.use(initReactI18next).init({
    resources,
    lng: readSavedLanguage(),
    fallbackLng: DEFAULT_LANGUAGE,
    ns: NAMESPACES,
    defaultNS: DEFAULT_NAMESPACE,
    interpolation: { escapeValue: false },
});

syncDocument(i18n.language);
i18n.on('languageChanged', syncDocument);

export default i18n;
