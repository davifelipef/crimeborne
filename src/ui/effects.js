import { SCREENS } from "../data/screens.js";

export function renderEffects(state) {
    const overlay = document.querySelector("#overlay");

    const policeAlert =
        state.screen === SCREENS.EXECUTION &&
        state.mission.stage === "execution" &&
        state.mission.policeArrived;

    overlay.classList.toggle(
        "police-alert",
        policeAlert
    );
}