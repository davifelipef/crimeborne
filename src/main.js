import "./styles/main.css";

import { GameEngine } from "./core/engine.js";
import { handleAction } from "./core/action-handler.js";

import { Renderer } from "./ui/renderer.js";
import { Settings } from "./ui/settings.js";

import { setLanguage } from "./i18n/i18n.js";

import {
    loadPreferences,
    savePreferences,
    applyTheme
} from "./systems/preferences.js";

const preferences = loadPreferences();

setLanguage(preferences.language);
applyTheme(preferences.theme);

const engine = new GameEngine();

const settings = new Settings(preferences, (updated) => {
    setLanguage(updated.language);
    applyTheme(updated.theme);
    savePreferences(updated);

    renderer.render(engine.getState());
});

const renderer = new Renderer((actionId) => {
    if (actionId === "settings") {
        settings.open();
        return;
    }

    handleAction(engine, actionId);
});

engine.subscribe((state) => {
    renderer.render(state);
});

renderer.render(engine.getState());

if (import.meta.env.DEV) {
    window.engine = engine;
}

if (import.meta.env.PROD && "serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
        try {
            await navigator.serviceWorker.register("./sw.js");
        } catch (error) {
            console.error(
                "Service Worker registration failed:",
                error
            );
        }
    });
}

console.info("Crimeborne initialized.");