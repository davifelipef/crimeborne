import {
    resolveConfrontation
} from "./consequences.js";

const OUTCOME_RESOLVERS = Object.freeze({
    confrontation: resolveConfrontation
});

export function resolveOutcome(state, choice) {
    if (choice.outcomeResolver) {
        const resolver =
            OUTCOME_RESOLVERS[choice.outcomeResolver];

        if (!Object.hasOwn(
            OUTCOME_RESOLVERS,
            choice.outcomeResolver
        )) {
            throw new Error(
                `Unknown outcome resolver: ${choice.outcomeResolver}`
            );
        }

        return resolver(state);
    }

    return choice.outcome ?? null;
}