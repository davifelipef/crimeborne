import "./styles/main.css";

import { GameEngine } from "./core/engine.js";
import { handleAction } from "./core/action-handler.js";
import { Renderer } from "./ui/renderer.js";

const engine = new GameEngine();

const renderer = new Renderer((actionId) => {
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
            console.error("Service Worker registration failed:", error);
        }
    });
}

console.info("Crimeborne initialized.");