import { ACTIONS } from "./actions.js";

export const SCREENS = Object.freeze({
    PLANNING: "planning",
    EXECUTION: "execution",
    RESOLUTION: "resolution"
});

export const SCREEN_DEFINITIONS = {
    [SCREENS.PLANNING]: {
        title: "planning.title",
        description: "planning.description",
        illustration: null,
        actions: [
            {
                id: ACTIONS.START_MISSION,
                label: "action.startMission"
            },
            {
                id: ACTIONS.INVENTORY,
                label: "action.inventory",
                disabled: true
            },
            {
                id: ACTIONS.CAREER,
                label: "action.career",
                disabled: true
            },
            {
                id: ACTIONS.SETTINGS,
                label: "action.settings"
            }
        ]
    },

    [SCREENS.EXECUTION]: {
        title: "execution.title",
        description: "execution.description",
        illustration: null,
        actions: [
            {
                id: ACTIONS.FINISH_MISSION,
                label: "action.finishMission"
            }
        ]
    },

    [SCREENS.RESOLUTION]: {
        title: "resolution.title",
        description: "resolution.description",
        illustration: null,
        actions: [
            {
                id: ACTIONS.CONTINUE,
                label: "action.continue"
            }
        ]
    }
};