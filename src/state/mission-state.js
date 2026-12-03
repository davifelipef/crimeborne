export function createMissionState() {
    return {
        crimeId: null,
        stage: "idle",
        step: null,
        locationId: null,

        choices: [],
        activeAction: null,
        actionsStarted: 0,
        flags: {},

        policeAlerted: false,
        policeArrived: false,

        notorietyGained: 0,

        loot: {
            money: 0,
            items: []
        },

        timer: {
            duration: 0,
            startedAt: null,
            active: false
        },

        outcome: null,
        settlement: null,
        recorded: false
    };
}