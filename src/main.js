import "./styles/main.css";

import { GameEngine } from "./core/engine.js";
import { EVENTS } from "./data/events.js";
import { registerGameActions } from "./systems/game-actions.js";
import { registerPWA } from "./systems/pwa.js";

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

import {
    MISSION_TIMER_ID
} from "./systems/mission-controller.js";

import { Career } from "./ui/career.js";

import {
    getFeedbackOrigin,
    showFloatingFeedback,
    clearFloatingFeedback
} from "./ui/floating-feedback.js";

const preferences = loadPreferences();

setLanguage(preferences.language);
applyTheme(preferences.theme);

const engine = new GameEngine();
const navigation = new NavigationManager();

registerGameActions(engine);

const career = new Career(engine);

function render() {
    renderer.render(
        engine.getState(),
        navigation.getCurrentView(),
        {
            timer: engine.getTimer(MISSION_TIMER_ID)
        }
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
    render,

    nextPage: () => renderer.nextPage(),
    previousPage: () => renderer.previousPage()
});

const renderer = new Renderer(
    handleUIAction,
    () => career.open()
);

engine.on(EVENTS.SCREEN_CHANGED, () => {
    navigation.reset();
    renderer.resetPagination();
});

engine.on(EVENTS.GAME_RESET, () => {
    navigation.reset();
    renderer.resetPagination();
});

engine.subscribe(render);

engine.on(EVENTS.TIMER_STARTED, timer => {
    if (timer.id === MISSION_TIMER_ID) {
        renderer.updateTimer(timer);
    }
});

engine.on(EVENTS.TIMER_TICK, timer => {
    if (timer.id === MISSION_TIMER_ID) {
        renderer.updateTimer(timer);
    }
});

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        engine.synchronizeTimers();
        render();
    }
});

window.addEventListener("pageshow", () => {
    engine.synchronizeTimers();
});

let feedbackOrigin = null;

engine.on(EVENTS.ACTION_STARTED, action => {
    feedbackOrigin = getFeedbackOrigin(
        action.choiceId
    );
});

engine.on(EVENTS.ACTION_COMPLETED, action => {
    if (document.visibilityState === "visible") {
        const origin =
            getFeedbackOrigin(action.choiceId) ??
            feedbackOrigin;

        showFloatingFeedback(
            origin,
            action.changes
        );
    }

    feedbackOrigin = null;
});

engine.on(EVENTS.ACTION_INTERRUPTED, () => {
    feedbackOrigin = null;
});

engine.on(EVENTS.GAME_RESET, () => {
    feedbackOrigin = null;

    clearFloatingFeedback();
});

render();

if (import.meta.env.DEV) {
    window.engine = engine;
    window.navigation = navigation;
}

if (import.meta.env.PROD && "serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
        try {
            registerPWA();
        } catch (error) {
            console.error(
                "Service Worker registration failed:",
                error
            );
        }
    });
}

console.info("Crimeborne initialized.");