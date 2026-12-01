import "./styles/main.css";

import { GameEngine } from "./core/engine.js";
import { EVENTS } from "./data/events.js";
import { registerGameActions } from "./systems/game-actions.js";

import { Renderer } from "./ui/renderer.js";
import { Settings } from "./ui/settings.js";
import { NavigationManager } from "./ui/navigation.js";
import { createUIActionHandler } from "./ui/ui-actions.js";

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
const navigation = new NavigationManager();

registerGameActions(engine);

function render() {
    renderer.render(
        engine.getState(),
        navigation.getCurrentView()
    );
}

const settings = new Settings(preferences, (updated) => {
    setLanguage(updated.language);
    applyTheme(updated.theme);
    savePreferences(updated);

    render();
});

const handleUIAction = createUIActionHandler({
    engine,
    navigation,
    settings,
    render
});

const renderer = new Renderer(handleUIAction);

engine.on(EVENTS.SCREEN_CHANGED, () => {
    navigation.reset();
});

engine.on(EVENTS.GAME_RESET, () => {
    navigation.reset();
});

engine.subscribe(render);

render();

if (import.meta.env.DEV) {
    window.engine = engine;
    window.navigation = navigation;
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