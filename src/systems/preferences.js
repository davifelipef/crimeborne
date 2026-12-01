const STORAGE_KEY = "crimeborne-preferences";

const DEFAULT_PREFERENCES = Object.freeze({
    language: "pt-BR",
    theme: "dark"
});

export function loadPreferences() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY)
        );

        return {
            language: ["pt-BR", "en-US"].includes(saved?.language)
                ? saved.language
                : DEFAULT_PREFERENCES.language,

            theme: ["light", "dark"].includes(saved?.theme)
                ? saved.theme
                : DEFAULT_PREFERENCES.theme
        };
    } catch {
        return { ...DEFAULT_PREFERENCES };
    }
}

export function savePreferences(preferences) {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(preferences)
        );
    } catch (error) {
        console.warn("Could not save preferences:", error);
    }
}

export function applyTheme(theme) {
    const root = document.documentElement;

    root.dataset.theme = theme;

    const background = getComputedStyle(root)
        .getPropertyValue("--color-background")
        .trim();

    document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", background);
}