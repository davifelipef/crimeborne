import { ACTIONS } from "../data/actions.js";
import { SCREENS } from "../data/screens.js";

import { createMissionState } from "../state/mission-state.js";

import {
    getCrimeDefinition,
    meetsCrimeRequirements
} from "./missions.js";

export function registerGameActions(engine) {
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
        () => {
            const state = engine.getState();
            const crimeId = state.mission.crimeId;

            if (
                state.screen !== SCREENS.PLANNING ||
                state.mission.stage !== "planning" ||
                !crimeId
            ) {
                throw new Error("No mission selected.");
            }

            if (!meetsCrimeRequirements(state.player, crimeId)) {
                throw new Error("Mission requirements not met.");
            }

            engine.updateState(state => {
                state.mission.stage = "execution";
            });

            engine.transitionTo(SCREENS.EXECUTION);
        }
    );

    engine.registerAction(
        ACTIONS.FINISH_MISSION,
        () => {
            engine.updateState(state => {
                state.mission.stage = "resolution";
            });

            engine.transitionTo(SCREENS.RESOLUTION);
        }
    );

    engine.registerAction(
        ACTIONS.CONTINUE,
        () => {
            engine.updateState(state => {
                state.mission = createMissionState();
            });

            engine.transitionTo(SCREENS.PLANNING);
        }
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