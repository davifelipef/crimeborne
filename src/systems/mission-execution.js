import { getCrimeDefinition } from "./missions.js";
import { changeWantedLevel } from "./wanted.js";

import {
    SHARED_MISSION_STEPS
} from "../data/mission-steps.js";

import { changeNotoriety } from "./career.js";

export function getCurrentStep(mission) {
    const crime = getCrimeDefinition(mission.crimeId);

    if (Object.hasOwn(crime.steps, mission.step)) {
        return crime.steps[mission.step];
    }

    if (
        Object.hasOwn(
            SHARED_MISSION_STEPS,
            mission.step
        )
    ) {
        return SHARED_MISSION_STEPS[mission.step];
    }

    throw new Error(`Unknown step: ${mission.step}`);
}

export function isChoiceAvailable(mission, choice) {

    if (!isChoiceVisible(mission, choice)) {
        return false;
    }

    if (choice.disabled) {
        return false;
    }
    
    if (choice.repeatable === false) {
        const alreadyExecuted = mission.choices.some(
            entry => entry.choiceId === choice.id
        );

        if (alreadyExecuted) {
            return false;
        }
    }

    const conditions = choice.conditions ?? {};

    return Object.entries(conditions).every(
        ([key, value]) => mission.flags[key] === value
    );
}

export function getMissionChoice(mission, choiceId) {
    const step = getCurrentStep(mission);

    const choice = step.choices.find(
        choice => choice.id === choiceId
    );

    if (!choice) {
        throw new Error(`Unknown choice: ${choiceId}`);
    }

    if (!isChoiceAvailable(mission, choice)) {
        throw new Error(`Unavailable choice: ${choiceId}`);
    }

    return choice;
}

export function applyMissionChoice(state, choice) {
    const effects = choice.effects ?? {};

    state.mission.choices.push({
        step: state.mission.step,
        choiceId: choice.id,
        timestamp: Date.now()
    });

    if (effects.flags) {
        Object.assign(
            state.mission.flags,
            effects.flags
        );
    }

    if (effects.wanted !== undefined) {
        state.player.wantedLevel = changeWantedLevel(
            state.player.wantedLevel,
            effects.wanted
        );
    }

    if (effects.notoriety !== undefined) {
        const previousNotoriety = state.career.notoriety;

        state.career.notoriety = changeNotoriety(
            previousNotoriety,
            effects.notoriety
        );

        state.mission.notorietyGained +=
            state.career.notoriety - previousNotoriety;
    }

    if (effects.money !== undefined) {
        if (
            !Number.isSafeInteger(effects.money) ||
            effects.money < 0
        ) {
            throw new Error("Invalid monetary reward.");
        }

        state.mission.loot.money += effects.money;
    }

    if (choice.next) {
        state.mission.step = choice.next;
    }
}

export function isChoiceVisible(mission, choice) {
    const conditions = choice.visibility ?? {};

    return Object.entries(conditions).every(
        ([key, value]) => mission.flags[key] === value
    );
}