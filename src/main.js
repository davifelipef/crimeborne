import "./styles/main.css";
import { GameEngine } from "./core/engine.js";

const engine = new GameEngine();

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
console.log(engine.getState());