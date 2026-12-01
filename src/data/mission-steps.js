export const SHARED_MISSION_STEPS = Object.freeze({
    "police-arrival": {
        title: "police.arrival.title",
        description: "police.arrival.description",

        choices: [
            {
                id: "confront-police",
                label: "action.confrontPolice",
                disabled: true
            },
            {
                id: "attempt-escape",
                label: "action.attemptEscape",
                disabled: true
            },
            {
                id: "negotiate",
                label: "action.negotiate",
                disabled: true
            },
            {
                id: "surrender",
                label: "action.surrender",
                outcome: "arrested"
            }
        ]
    }
});