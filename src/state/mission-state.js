export function createMissionState() {
    return {
        crimeId: null,
        stage: "idle",
        step: null,
        locationId: null,

        choices: [],
        flags: {},

        policeAlerted: false,
        policeArrived: false,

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
        settlement: null
    };
}