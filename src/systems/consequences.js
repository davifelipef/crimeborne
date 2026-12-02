import { OUTCOMES } from "../data/outcomes.js";

export const CRIMINAL_PROFILE_THRESHOLD = 60;

export function resolveConfrontation(state) {
    return state.career.notoriety >= CRIMINAL_PROFILE_THRESHOLD
        ? OUTCOMES.DEAD
        : OUTCOMES.ARRESTED;
}