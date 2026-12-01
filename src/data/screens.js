export const SCREENS = Object.freeze({
    PLANNING: "planning",
    EXECUTION: "execution",
    RESOLUTION: "resolution"
});

export const SCREEN_DEFINITIONS = {
    [SCREENS.PLANNING]: {
        title: "Planning",
        description: "Choose your next move.",
        illustration: null,
        actions: [
            {
                id: "start-mission",
                label: "Start mission"
            },
            {
                id: "inventory",
                label: "Inventory",
                disabled: true
            },
            {
                id: "career",
                label: "Criminal career",
                disabled: true
            },
            {
                id: "settings",
                label: "Settings",
                disabled: true
            }
        ]
    },

    [SCREENS.EXECUTION]: {
        title: "Execution",
        description: "The mission is in progress.",
        illustration: null,
        actions: [
            {
                id: "finish-mission",
                label: "Finish mission"
            }
        ]
    },

    [SCREENS.RESOLUTION]: {
        title: "Resolution",
        description: "Face the consequences of your actions.",
        illustration: null,
        actions: [
            {
                id: "continue",
                label: "Continue"
            }
        ]
    }
};