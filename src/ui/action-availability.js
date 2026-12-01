import { ACTIONS } from "../data/actions.js";
import { meetsCrimeRequirements } from "../systems/missions.js";

const ACTION_CONDITIONS = Object.freeze({
    [ACTIONS.CONFIRM_MISSION]: state => {
        const crimeId = state.mission.crimeId;

        return Boolean(
            crimeId &&
            meetsCrimeRequirements(state.player, crimeId)
        );
    }
});

export function resolveActions(actions, state) {
    return actions.map(action => {
        const condition = Object.hasOwn(
            ACTION_CONDITIONS,
            action.id
        )
            ? ACTION_CONDITIONS[action.id]
            : null;

        return {
            ...action,
            disabled: Boolean(
                action.disabled ||
                (condition && !condition(state))
            )
        };
    });
}