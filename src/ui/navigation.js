import { VIEW_DEFINITIONS } from "../data/views.js";

export class NavigationManager {
    #stack = [];

    getCurrentView() {
        const viewId = this.#stack.at(-1);

        return viewId
            ? VIEW_DEFINITIONS[viewId]
            : null;
    }

    getHistory() {
        return [...this.#stack];
    }

    open(viewId, screen) {
        if (!Object.hasOwn(VIEW_DEFINITIONS, viewId)) {
            throw new Error(`Unknown view: ${viewId}`);
        }

        const view = VIEW_DEFINITIONS[viewId];

        if (view.screen !== screen) {
            throw new Error(
                `View ${viewId} is unavailable in ${screen}`
            );
        }

        if (this.#stack.at(-1) === viewId) {
            return;
        }

        this.#stack.push(viewId);
    }

    back() {
        return this.#stack.pop() ?? null;
    }

    reset() {
        this.#stack = [];
    }
}