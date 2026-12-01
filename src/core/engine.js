import { createGameState } from "../state/game-state.js";
import { StateMachine } from "./state-machine.js";

export class GameEngine {
    #state;
    #stateMachine;
    #listeners;

    constructor(initialState = createGameState()) {
        this.#state = structuredClone(initialState);
        this.#stateMachine = new StateMachine();
        this.#listeners = new Set();
    }

    getState() {
        return structuredClone(this.#state);
    }

    subscribe(listener) {
        this.#listeners.add(listener);

        return () => {
            this.#listeners.delete(listener);
        };
    }

    #notify() {
        for (const listener of this.#listeners) {
            listener(this.getState());
        }
    }

    transitionTo(screen) {
        this.#state.screen = this.#stateMachine.transition(
            this.#state.screen,
            screen
        );

        this.#notify();
    }

    reset() {
        this.#state = createGameState();

        this.#notify();
    }
}