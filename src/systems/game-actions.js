import { ACTIONS } from "../data/actions.js";
import { SCREENS } from "../data/screens.js";

export function registerGameActions(engine) {
    engine.registerAction(
        ACTIONS.START_MISSION,
        () => engine.transitionTo(SCREENS.EXECUTION)
    );

    engine.registerAction(
        ACTIONS.FINISH_MISSION,
        () => engine.transitionTo(SCREENS.RESOLUTION)
    );

    engine.registerAction(
        ACTIONS.CONTINUE,
        () => engine.transitionTo(SCREENS.PLANNING)
    );

    engine.registerAction(
        ACTIONS.EXPLORE,
        () => engine.transitionTo(SCREENS.EXPLORATION)
    );

    engine.registerAction(
        ACTIONS.RETURN_TO_PLANNING,
        () => engine.transitionTo(SCREENS.PLANNING)
    );
}