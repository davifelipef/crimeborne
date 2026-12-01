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
                id: "start-mission",
                label: "action.startMission"
            },
            {
                id: "inventory",
                label: "action.inventory",
                disabled: true
            },
            {
                id: "career",
                label: "action.career",
                disabled: true
            },
            {
                id: "settings",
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
                id: "finish-mission",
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
                id: "continue",
                label: "action.continue"
            }
        ]
    }
};