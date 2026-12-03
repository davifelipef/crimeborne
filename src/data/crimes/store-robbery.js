import { OUTCOMES } from "../outcomes.js";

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
                    id: "action-a",
                    label: "action.testA",
                    duration: 2,
                    repeatable: false,

                    effects: {
                        notoriety: 1
                    }
                },

                {
                    id: "action-b",
                    label: "action.testB",
                    duration: 4,
                    repeatable: false,

                    effects: {
                        money: 50,
                        notoriety: 1
                    }
                },

                {
                    id: "action-c",
                    label: "action.testC",
                    duration: 3,
                    repeatable: false,

                    effects: {
                        wanted: 1,
                        notoriety: 2
                    }
                },

                {
                    id: "proceed",
                    label: "action.proceed",
                    repeatable: false,
                    next: "progress"
                }
            ]
        },

        progress: {
            description: "crime.storeRobbery.progress",

            choices: [
                {
                    id: "action-d",
                    label: "action.testD",
                    duration: 3,
                    repeatable: false,

                    effects: {
                        money: 75
                    }
                },

                {
                    id: "action-e",
                    label: "action.testE",
                    duration: 5,
                    repeatable: false,

                    effects: {
                        money: 100,
                        notoriety: 2
                    }
                },

                {
                    id: "action-f",
                    label: "action.testF",
                    duration: 2,
                    repeatable: false,

                    effects: {
                        wanted: 1,
                        notoriety: 3
                    }
                },

                {
                    id: "finish",
                    label: "action.leaveStore",
                    duration: 3,
                    repeatable: false,
                    outcome: OUTCOMES.SUCCESS
                }
            ]
        }
    }
});