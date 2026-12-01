import { SCREENS } from "../data/screens.js";

export function handleAction(engine, actionId) {
    switch (actionId) {
        case "start-mission":
            engine.transitionTo(SCREENS.EXECUTION);
            break;

        case "finish-mission":
            engine.transitionTo(SCREENS.RESOLUTION);
            break;

        case "continue":
            engine.transitionTo(SCREENS.PLANNING);
            break;

        default:
            console.warn(`Unknown action: ${actionId}`);
    }
}