import { SCREENS } from "../data/screens.js";

const TRANSITIONS = Object.freeze({
    [SCREENS.PLANNING]: [
        SCREENS.EXECUTION,
        SCREENS.EXPLORATION
    ],

    [SCREENS.EXPLORATION]: [
        SCREENS.PLANNING
    ],

    [SCREENS.EXECUTION]: [
        SCREENS.RESOLUTION
    ],

    [SCREENS.RESOLUTION]: [
        SCREENS.PLANNING
    ]
});

export class StateMachine {
    canTransition(current, next) {
        return TRANSITIONS[current]?.includes(next) ?? false;
    }

    transition(current, next) {
        if (!this.canTransition(current, next)) {
            throw new Error(
                `Invalid transition: ${current} -> ${next}`
            );
        }

        return next;
    }
}