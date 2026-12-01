import { ACTIONS } from "./actions.js";

export const SCREENS = Object.freeze({
    PLANNING: "planning",
    EXPLORATION: "exploration",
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
                id: ACTIONS.EXPLORE,
                label: "action.explore"
            },
            {
                id: ACTIONS.INVENTORY,
                label: "action.inventory",
                disabled: true
            },
            {
                id: ACTIONS.SETTINGS,
                label: "action.settings"
            }
        ]
    },

    [SCREENS.EXPLORATION]: {
        title: "exploration.title",
        description: "exploration.description",
        illustration: null,
        actions: [
            {
                id: "view:commerce",
                label: "action.commerce"
            },
            {
                id: "view:vehicles",
                label: "action.vehicles"
            },
            {
                id: "view:properties",
                label: "action.properties"
            },
            {
                id: ACTIONS.RETURN_TO_PLANNING,
                label: "action.back"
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