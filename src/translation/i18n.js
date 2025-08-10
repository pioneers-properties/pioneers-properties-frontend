import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";
import translationsInEng from './assets/locales/en/Translation';
import translationsInArabic from './assets/locales/ar/Translation';
import translationsInFrench from './assets/locales/fr/Translation'; // Import French translations
import translationsInGerman from './assets/locales/de/Translation'; // Import German translations
import translationsInChinese from './assets/locales/zh/Translation'; // Import Chinese translations

// Define the resources for each language
const resources = {
  en: {
    translation: translationsInEng
  },
  ar: {
    translation: translationsInArabic
  },
  fr: {
    translation: translationsInFrench // Add French translations
  },
  de: {
    translation: translationsInGerman // Add German translations
  },
  zh: {
    translation: translationsInChinese // Add Chinese translations
  },
};

// Initialize i18next
i18n
  .use(initReactI18next) // Pass i18n instance to react-i18next
  .use(Backend) // Load translations from your backend
  .use(LanguageDetector) // Detect user language
  .init({
    resources, // Load the defined resources
    lng: "en", // Default language
    debug: true, // Enable debug mode for development
    fallbackLng: "en", // Fallback language if the selected language is not available
    interpolation: {
      escapeValue: false // React already escapes values to prevent XSS
    },
    ns: "translation", // Define the default namespace
    defaultNS: "translation", // Set the default namespace
    react: {
      useSuspense: false // Disable suspense for loading translations
    },
    // Optional: configure detection order if using LanguageDetector
    detection: {
      order: ['querystring', 'cookie', 'localStorage', 'sessionStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage', 'cookie'],
    },
  });

// Export the i18n instance
export default i18n;
