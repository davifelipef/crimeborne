import { EVENTS } from "../data/events.js";

export const ACTION_TIMER_ID = "mission-action";

export function startAction(engine, choice) {
    const state = engine.getState();

    if (state.mission.activeAction !== null) {
        throw new Error("Another action is already running.");
    }

    if (
        !Number.isSafeInteger(choice.duration) ||
        choice.duration <= 0
    ) {
        throw new Error("Invalid action duration.");
    }

    engine.startTimer(
        ACTION_TIMER_ID,
        choice.duration
    );

    const timer = engine.getTimer(ACTION_TIMER_ID);

    const action = {
        choiceId: choice.id,
        step: state.mission.step,
        duration: choice.duration,
        startedAt: timer.startedAt,
        endsAt: timer.endsAt
    };

    engine.updateState(state => {
        state.mission.activeAction = action;
        state.mission.actionsStarted += 1;
    });

    engine.emit(EVENTS.ACTION_STARTED, action);
}

export function completeAction(engine, applyChoice) {
    const previousState = engine.getState();
    const action = previousState.mission.activeAction;

    if (!action) {
        return false;
    }

    engine.updateState(state => {
        state.mission.activeAction = null;

        applyChoice(state);
    });

    const currentState = engine.getState();

    const changes = {
        money:
            currentState.mission.loot.money -
            previousState.mission.loot.money,

        notoriety:
            currentState.career.notoriety -
            previousState.career.notoriety,

        wanted:
            currentState.player.wantedLevel -
            previousState.player.wantedLevel
    };

    engine.emit(EVENTS.ACTION_COMPLETED, {
        ...action,
        changes
    });

    return true;
}

export function interruptAction(engine) {
    const action = engine.getState().mission.activeAction;

    if (!action) {
        return false;
    }

    engine.cancelTimer(ACTION_TIMER_ID);

    engine.updateState(state => {
        state.mission.activeAction = null;
    });

    engine.emit(EVENTS.ACTION_INTERRUPTED, action);

    return true;
}