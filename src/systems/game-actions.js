import { ACTIONS } from "../data/actions.js";
import { SCREENS } from "../data/screens.js";

import { createMissionState } from "../state/mission-state.js";
import { getCrimeDefinition } from "./missions.js";

import {
    startMission,
    executeMissionChoice,
    registerMissionEvents
} from "./mission-controller.js";

import { OUTCOMES } from "../data/outcomes.js";

export function registerGameActions(engine) {
    registerMissionEvents(engine);

    engine.registerAction(
        ACTIONS.SELECT_CRIME,
        ({ crimeId }) => {
            const state = engine.getState();

            if (state.screen !== SCREENS.PLANNING) {
                throw new Error("Invalid screen.");
            }

            getCrimeDefinition(crimeId);

            engine.updateState(state => {
                state.mission = createMissionState();
                state.mission.crimeId = crimeId;
                state.mission.stage = "planning";
            });
        }
    );

    engine.registerAction(
        ACTIONS.CONFIRM_MISSION,
        () => startMission(engine)
    );

    engine.registerAction(
        ACTIONS.MISSION_CHOICE,
        ({ choiceId }) => {
            executeMissionChoice(engine, choiceId);
        }
    );

    engine.registerAction(ACTIONS.CONTINUE, () => {
        const state = engine.getState();

        if (state.screen !== SCREENS.RESOLUTION) {
            throw new Error("No mission to conclude.");
        }

        if (state.mission.outcome === OUTCOMES.DEAD) {
            engine.reset();
            return;
        }

        engine.updateState(state => {
            state.mission = createMissionState();
            state.player.wantedLevel = 0;
        });

        engine.transitionTo(SCREENS.PLANNING);
    });

    engine.registerAction(
        ACTIONS.EXPLORE,
        () => engine.transitionTo(SCREENS.EXPLORATION)
    );

    engine.registerAction(
        ACTIONS.RETURN_TO_PLANNING,
        () => engine.transitionTo(SCREENS.PLANNING)
    );
}