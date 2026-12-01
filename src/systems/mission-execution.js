import { getCrimeDefinition } from "./missions.js";
import { changeWantedLevel } from "./wanted.js";

export function getCurrentStep(mission) {
    const crime = getCrimeDefinition(mission.crimeId);

    if (!Object.hasOwn(crime.steps, mission.step)) {
        throw new Error(
            `Unknown mission step: ${mission.step}`
        );
    }

    return crime.steps[mission.step];
}

export function getMissionChoice(mission, choiceId) {
    const step = getCurrentStep(mission);

    const choice = step.choices.find(
        choice => choice.id === choiceId
    );

    if (!choice) {
        throw new Error(
            `Unavailable mission choice: ${choiceId}`
        );
    }

    return choice;
}

export function applyMissionChoice(state, choice) {
    const crime = getCrimeDefinition(
        state.mission.crimeId
    );

    const effects = choice.effects ?? {};

    state.mission.choices[state.mission.step] =
        choice.id;

    if (effects.wanted !== undefined) {
        state.player.wantedLevel = changeWantedLevel(
            state.player.wantedLevel,
            effects.wanted
        );
    }

    if (effects.rewardFraction !== undefined) {
        const reward = Math.floor(
            crime.reward.money * effects.rewardFraction
        );

        state.mission.loot.money += reward;
    }

    if (choice.next) {
        state.mission.step = choice.next;
    }
}