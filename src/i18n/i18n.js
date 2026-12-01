import ptBR from "./locales/pt-BR.js";
import enUS from "./locales/en-US.js";

export const DEFAULT_LANGUAGE = "pt-BR";

const translations = {
    "pt-BR": ptBR,
    "en-US": enUS
};

let currentLanguage = DEFAULT_LANGUAGE;

export function setLanguage(language) {
    currentLanguage = Object.hasOwn(translations, language)
        ? language
        : DEFAULT_LANGUAGE;

    document.documentElement.lang = currentLanguage;
}

export function getLanguage() {
    return currentLanguage;
}

export function t(key, params = {}) {
    const translation =
        translations[currentLanguage][key] ??
        translations[DEFAULT_LANGUAGE][key] ??
        key;

    return translation.replace(
        /\{(\w+)\}/g,
        (match, name) => params[name] ?? match
    );
}