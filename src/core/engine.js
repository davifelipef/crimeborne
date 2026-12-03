import { createGameState } from "../state/game-state.js";
import { EVENTS } from "../data/events.js";

import { StateMachine } from "./state-machine.js";
import { EventManager } from "./event-manager.js";
import { ActionManager } from "./action-manager.js";
import { TimerManager } from "./timer-manager.js";

export class GameEngine {
    #state;
    #stateMachine;
    #events;
    #actions;
    #timers;

    constructor(initialState = createGameState()) {
        this.#state = structuredClone(initialState);
        this.#stateMachine = new StateMachine();
        this.#events = new EventManager();
        this.#actions = new ActionManager();
        this.#timers = new TimerManager(this.#events);
    }

    getState() {
        return structuredClone(this.#state);
    }

    subscribe(listener) {
        return this.on(EVENTS.STATE_CHANGED, listener);
    }

    on(eventName, listener) {
        return this.#events.on(eventName, listener);
    }

    #notify() {
        this.#events.emit(
            EVENTS.STATE_CHANGED,
            this.getState()
        );
    }

    registerAction(actionId, handler) {
        this.#actions.register(actionId, handler);
    }

    executeAction(actionId, payload = {}) {
        const result = this.#actions.execute(
            actionId,
            payload
        );

        this.#events.emit(EVENTS.ACTION_EXECUTED, {
            actionId,
            payload
        });

        return result;
    }

    startTimer(timerId, duration, priority = 0) {
        return this.#timers.start(
            timerId,
            duration,
            priority
        );
    }

    synchronizeTimers() {
        this.#timers.synchronize();
    }

    getTimer(timerId) {
        return this.#timers.get(timerId);
    }

    hasTimer(timerId) {
        return this.#timers.has(timerId);
    }

    cancelTimer(timerId) {
        return this.#timers.cancel(timerId);
    }

    transitionTo(screen) {
        const previous = this.#state.screen;

        this.#state.screen = this.#stateMachine.transition(
            previous,
            screen
        );

        this.#events.emit(EVENTS.SCREEN_CHANGED, {
            previous,
            current: this.#state.screen
        });

        this.#notify();
    }

    reset() {
        this.#timers.clear();

        this.#state = createGameState();

        this.#events.emit(
            EVENTS.GAME_RESET,
            this.getState()
        );

        this.#notify();
    }

    updateState(updater) {
        if (typeof updater !== "function") {
            throw new TypeError("Updater must be a function.");
        }

        const draft = this.getState();

        updater(draft);

        if (draft.screen !== this.#state.screen) {
            throw new Error(
                "Screen changes must use transitionTo()."
            );
        }

        this.#state = structuredClone(draft);

        this.#notify();
    }

    emit(eventName, payload) {
        this.#events.emit(eventName, payload);
    }
}