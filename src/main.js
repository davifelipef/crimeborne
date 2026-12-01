import "./styles/main.css";
import { createGameState } from "./state/game-state.js";

const gameState = createGameState();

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
console.log(gameState);