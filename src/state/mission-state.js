export function createMissionState() {
    return {
        crimeId: null,
        stage: "idle",
        locationId: null,
        choices: {},
        flags: {},
        loot: {
            money: 0,
            items: []
        },
        timer: {
            duration: 0,
            startedAt: null,
            active: false
        },
        outcome: null
    };
}