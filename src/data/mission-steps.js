import { OUTCOMES } from "./outcomes.js";

export const SHARED_MISSION_STEPS = Object.freeze({
    "police-arrival": {
        title: "police.arrival.title",
        description: "police.arrival.description",

        choices: [
            {
                id: "confront-police",
                label: "action.confrontPolice",
                next: "confrontation"
            },
            {
                id: "attempt-escape",
                label: "action.attemptEscape",
                next: "escape"
            },
            {
                id: "negotiate",
                label: "action.negotiate",
                visibility: {
                    civiliansPresent: true
                },
                next: "negotiation"
            },
            {
                id: "surrender",
                label: "action.surrender",
                outcome: OUTCOMES.ARRESTED
            }
        ]
    },

    escape: {
        title: "escape.title",
        description: "escape.description",

        choices: [
            {
                id: "resolve-escape",
                label: "action.resolveEscape",
                outcome: OUTCOMES.SUCCESS
            }
        ]
    },

    confrontation: {
        title: "confrontation.title",
        description: "confrontation.description",

        choices: [
            {
                id: "last-chance",
                label: "action.attemptEscape",
                next: "escape"
            },
            {
                id: "continue-confrontation",
                label: "action.continueConfrontation",
                outcomeResolver: "confrontation"
            }
        ]
    },

    negotiation: {
        title: "negotiation.title",
        description: "negotiation.description",

        choices: [
            {
                id: "accept-agreement",
                label: "action.acceptAgreement",
                outcome: OUTCOMES.ARRESTED
            },
            {
                id: "end-negotiation",
                label: "action.endNegotiation",
                next: "confrontation"
            }
        ]
    }
});