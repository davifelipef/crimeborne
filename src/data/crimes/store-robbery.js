export const STORE_ROBBERY = Object.freeze({
    id: "store-robbery",

    name: "crime.storeRobbery.name",
    description: "crime.storeRobbery.description",

    initialFlags: {
        civiliansPresent: true
    },

    requirements: Object.freeze([
        Object.freeze({
            itemId: "pistol",
            quantity: 1
        })
    ]),

    duration: 30,

    initialStep: "arrival",

    steps: {
        arrival: {
            description: "crime.storeRobbery.arrival",

            choices: [
                {
                    id: "advance",
                    label: "action.advance",
                    duration: 2,
                    repeatable: false,
                    next: "progress",
                    effects: {
                        wanted: 1,
                        money: 125,
                        notoriety: 1,
                        alertPolice: true
                    }
                },
                {
                    id: "withdraw",
                    label: "action.withdraw",
                    outcome: "aborted"
                }
            ]
        },

        progress: {
            description: "crime.storeRobbery.progress",

            choices: [
                {
                    id: "complete-objective",
                    label: "action.completeObjective",
                    duration: 4,
                    repeatable: false,
                    next: "completed",
                    effects: {
                        wanted: 1,
                        money: 125,
                        notoriety: 2
                    }
                },
                {
                    id: "finish",
                    label: "action.finishMission",
                    outcome: "success"
                }
            ]
        },

        completed: {
            description: "crime.storeRobbery.completed",

            choices: [
                {
                    id: "finish",
                    label: "action.finishMission",
                    duration: 3,
                    outcome: "success"
                }
            ]
        }
    }
});