export class ActionManager {
    #actions = new Map();

    register(actionId, handler) {
        if (typeof handler !== "function") {
            throw new TypeError("Action handler must be a function.");
        }

        if (this.#actions.has(actionId)) {
            throw new Error(
                `Action already registered: ${actionId}`
            );
        }

        this.#actions.set(actionId, handler);
    }

    unregister(actionId) {
        return this.#actions.delete(actionId);
    }

    has(actionId) {
        return this.#actions.has(actionId);
    }

    execute(actionId, payload = {}) {
        const handler = this.#actions.get(actionId);

        if (!handler) {
            throw new Error(`Unknown action: ${actionId}`);
        }

        return handler(payload);
    }
}