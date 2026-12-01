import { ACTIONS } from "../data/actions.js";

const MAX_CARDS = 4;

export function paginateActions(actions) {
    if (actions.length <= MAX_CARDS) {
        return [[...actions]];
    }

    const remaining = [...actions];
    const pages = [];

    const next = {
        id: ACTIONS.NEXT_PAGE,
        label: "action.moreOptions"
    };

    const previous = {
        id: ACTIONS.PREVIOUS_PAGE,
        label: "action.back"
    };

    pages.push([
        ...remaining.splice(0, 3),
        next
    ]);

    while (remaining.length > 3) {
        pages.push([
            ...remaining.splice(0, 2),
            previous,
            next
        ]);
    }

    pages.push([
        ...remaining,
        previous
    ]);

    return pages;
}

export class PaginationManager {
    #page = 0;
    #context = null;
    #pages = [[]];

    resolve(actions, context) {
        if (this.#context !== context) {
            this.#context = context;
            this.#page = 0;
        }

        this.#pages = paginateActions(actions);

        this.#page = Math.min(
            this.#page,
            this.#pages.length - 1
        );

        return this.#pages[this.#page];
    }

    next() {
        this.#page = Math.min(
            this.#page + 1,
            this.#pages.length - 1
        );
    }

    previous() {
        this.#page = Math.max(
            0,
            this.#page - 1
        );
    }

    getPage() {
        return this.#page + 1;
    }

    getPageCount() {
        return this.#pages.length;
    }

    reset() {
        this.#page = 0;
        this.#context = null;
        this.#pages = [[]];
    }
}