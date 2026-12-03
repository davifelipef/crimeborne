import { ACTIONS } from "../data/actions.js";

import {
    SCREEN_DEFINITIONS
} from "../data/screens.js";

import {
    getCrimeDefinition
} from "../systems/missions.js";

import {
    getCurrentStep,
    isChoiceAvailable,
    isChoiceVisible
} from "../systems/mission-execution.js";

import { OUTCOMES } from "../data/outcomes.js";

const DYNAMIC_DEFINITIONS = Object.freeze({
    "mission-execution": (definition, state) => {
        if (state.mission.stage !== "execution") {
            return {
                ...definition,
                content: null,
                actions: []
            };
        }

        const crime = getCrimeDefinition(
            state.mission.crimeId
        );

        const step = getCurrentStep(state.mission);

        return {
            ...definition,
            title: step.title ?? crime.name,
            description: step.description,

            actions: step.choices
            .filter(choice =>
                isChoiceVisible(state.mission, choice)
            )
            .map(choice => {
                const activeAction = state.mission.activeAction;

                const completed =
                    choice.repeatable === false &&
                    state.mission.choices.some(
                        entry => entry.choiceId === choice.id
                    );

                const running =
                    activeAction?.choiceId === choice.id &&
                    activeAction?.step === state.mission.step;

                return {
                    id: ACTIONS.MISSION_CHOICE,
                    label: choice.label,

                    payload: {
                        choiceId: choice.id
                    },

                    disabled:
                        Boolean(activeAction) ||
                        !isChoiceAvailable(
                            state.mission,
                            choice
                        ),

                    completed,
                    running,

                    execution: running
                        ? activeAction
                        : null
                };
            })
        };
    },

    "mission-resolution": (definition, state) => ({
        ...definition,

        actions: definition.actions.map(action => ({
            ...action,

            label:
                action.id === ACTIONS.CONTINUE &&
                state.mission.outcome === OUTCOMES.DEAD
                    ? "action.newGame"
                    : action.label
        }))
    })
});

export function resolveScreen(state, view = null) {
    const definition =
        view ?? SCREEN_DEFINITIONS[state.screen];

    if (!definition) {
        throw new Error(
            `Unknown screen: ${state.screen}`
        );
    }

    if (!definition.dynamic) {
        return definition;
    }

    const resolver =
        DYNAMIC_DEFINITIONS[definition.dynamic];

    if (!resolver) {
        throw new Error(
            `Unknown dynamic definition: ${definition.dynamic}`
        );
    }

    return resolver(definition, state);
}