import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import es from './es.json';
import en from './en.json';

// Keep <html lang>, title and description in step with the active language
const META = {
  en: {
    title: 'Andrew Myer — Theology · Philosophy · Psychology',
    description: 'Academic and interdisciplinary author. Doctor of Reformed Theology, philosopher and psychologist. Works in theology, philosophy and psychology.',
  },
  es: {
    title: 'Andrew Myer — Teología · Filosofía · Psicología',
    description: 'Autor académico e interdisciplinario. Doctor en Teología Reformada, filósofo y psicólogo. Obra en teología, filosofía y psicología.',
  },
};
i18n.on('languageChanged', (lng) => {
  const lang = lng.startsWith('es') ? 'es' : 'en';
  document.documentElement.lang = lang;
  document.title = META[lang].title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', META[lang].description);
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      es: { translation: es },
      en: { translation: en },
    },
    // English for every visitor; only a saved choice from the selector overrides it.
    // The "-v2" key ignores the Spanish that the old auto-detection saved for past visitors.
    detection: {
      order: ['localStorage'],
      caches: ['localStorage'],
      lookupLocalStorage: 'andrew-myer-lang-v2',
    },
    fallbackLng: 'en',  // default English
    supportedLngs: ['es', 'en'],
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
