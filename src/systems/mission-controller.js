import { EVENTS } from "../data/events.js";
import { SCREENS } from "../data/screens.js";
import { resolveOutcome } from "./outcome-resolver.js";
import { recordMission } from "./career.js";

import {
    getCrimeDefinition,
    meetsCrimeRequirements
} from "./missions.js";

import {
    getMissionChoice,
    applyMissionChoice
} from "./mission-execution.js";

import {
    MISSION_TIMER_ID,
    alertPolice,
    arrivePolice
} from "./police.js";

import { applySettlement } from "./rewards.js";

import {
    ACTION_TIMER_ID,
    startAction,
    completeAction,
    interruptAction
} from "./action-execution.js";

export { MISSION_TIMER_ID };

export function startMission(engine) {
    const state = engine.getState();
    const crimeId = state.mission.crimeId;

    if (
        state.screen !== SCREENS.PLANNING ||
        state.mission.stage !== "planning" ||
        !crimeId
    ) {
        throw new Error("No mission selected.");
    }

    if (!meetsCrimeRequirements(state.player, crimeId)) {
        throw new Error("Mission requirements not met.");
    }

    const crime = getCrimeDefinition(crimeId);

    engine.updateState(state => {
        state.mission.stage = "execution";
        state.mission.step = crime.initialStep;

        state.mission.flags = structuredClone(
            crime.initialFlags ?? {}
        );

        state.mission.policeAlerted = false;
        state.mission.policeArrived = false;

        state.mission.timer = {
            duration: crime.duration,
            startedAt: null,
            active: false
        };
    });

    engine.transitionTo(SCREENS.EXECUTION);

    engine.emit(EVENTS.MISSION_STARTED, {
        crimeId
    });
}

export function finishMission(engine, outcome) {
    const state = engine.getState();

    if (
        state.screen !== SCREENS.EXECUTION ||
        state.mission.stage !== "execution" ||
        state.mission.settlement !== null
    ) {
        return;
    }

    interruptAction(engine);

    engine.cancelTimer(MISSION_TIMER_ID);

    engine.updateState(state => {
        state.mission.stage = "resolution";
        state.mission.timer.active = false;
        state.mission.outcome = outcome;

        applySettlement(state, outcome);

        recordMission(state);

        state.player.wantedLevel = 0;
    });

    engine.transitionTo(SCREENS.RESOLUTION);

    engine.emit(
        EVENTS.MISSION_FINISHED,
        engine.getState().mission
    );
}

export function executeMissionChoice(engine, choiceId) {
    const previousState = engine.getState();

    engine.synchronizeTimers();

    const state = engine.getState();

    if (
        state.screen !== SCREENS.EXECUTION ||
        state.mission.stage !== "execution"
    ) {
        return;
    }

    if (
        previousState.mission.step !== state.mission.step
    ) {
        return;
    }

    if (state.mission.activeAction) {
        return;
    }

    const choice = getMissionChoice(
        state.mission,
        choiceId
    );

    if (choice.duration > 0) {
        startAction(engine, choice);

        const mission = engine.getState().mission;

        if (
            mission.actionsStarted === 2 &&
            !mission.policeAlerted &&
            !mission.policeArrived
        ) {
            alertPolice(engine);
        }

        return;
    }

    commitMissionChoice(engine, choice);
}

export function registerMissionEvents(engine) {
    engine.on(EVENTS.TIMER_COMPLETED, timer => {
        if (timer.id === MISSION_TIMER_ID) {
            arrivePolice(engine);
            return;
        }

        if (timer.id !== ACTION_TIMER_ID) {
            return;
        }

        const state = engine.getState();
        const action = state.mission.activeAction;

        if (!action) {
            return;
        }

        if (
            state.screen !== SCREENS.EXECUTION ||
            state.mission.stage !== "execution" ||
            state.mission.step !== action.step
        ) {
            interruptAction(engine);
            return;
        }

        const choice = getMissionChoice(
            state.mission,
            action.choiceId
        );

        commitMissionChoice(engine, choice);
    });
}

function commitMissionChoice(engine, choice) {
    const state = engine.getState();

    if (state.mission.activeAction) {
        completeAction(engine, draft => {
            applyMissionChoice(draft, choice);
        });
    } else {
        engine.updateState(draft => {
            applyMissionChoice(draft, choice);
        });
    }

    engine.emit(EVENTS.MISSION_CHOICE_MADE, {
        crimeId: state.mission.crimeId,
        step: state.mission.step,
        choiceId: choice.id
    });

    const outcome = resolveOutcome(
        engine.getState(),
        choice
    );

    if (outcome) {
        finishMission(engine, outcome);
    }
}