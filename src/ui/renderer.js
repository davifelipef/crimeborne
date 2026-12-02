import { renderHUD } from "./hud.js";
import { renderCards } from "./cards.js";
import { t } from "../i18n/i18n.js";
import { renderContent } from "./content.js";
import { resolveActions } from "./action-availability.js";
import { resolveScreen } from "./screen-resolver.js";
import { renderEffects } from "./effects.js";
import { renderTimer } from "./timer.js";
import { PaginationManager } from "./pagination.js";

export class Renderer {
    #elements;
    #onAction;
    #pagination = new PaginationManager();
    #onCareerClick;

    constructor(onAction, onCareerClick) {
        this.#onAction = onAction;

        this.#elements = {
            hud: document.querySelector("#hud"),
            illustration: document.querySelector("#illustration"),
            info: document.querySelector("#screen-info"),
            indicators: document.querySelector("#indicators"),
            actions: document.querySelector("#actions")
        };

        this.#onCareerClick = onCareerClick;
    }

    updateTimer(timer) {
        const indicator = document.querySelector(
            "#mission-timer"
        );

        if (!indicator) {
            return;
        }

        renderTimer(indicator, {
            ...timer,
            label: t("mission.timeRemaining")
        });
    }

    render(state, view = null, context = {}) {
        const definition = resolveScreen(state, view);

        renderHUD(
            this.#elements.hud,
            state,
            this.#onCareerClick
        );

        this.#renderInfo(definition);
        this.#renderIllustration(definition);

        renderContent(
            this.#elements.indicators,
            definition.content,
            state,
            context
        );

        const actions = resolveActions(
            definition.actions,
            state
        );

        const paginationContext = JSON.stringify([
            state.screen,
            view?.title ?? null,
            state.mission.crimeId,
            state.mission.step
        ]);

        const visibleActions = this.#pagination.resolve(
            actions,
            paginationContext
        );

        renderCards(
            this.#elements.actions,
            visibleActions,
            this.#onAction
        );

        renderEffects(state);
    }

    #renderInfo(screen) {
        const title = document.createElement("h1");
        title.textContent = t(screen.title);

        const description = document.createElement("p");
        description.textContent = screen.description
            ? t(screen.description)
            : "";

        this.#elements.info.replaceChildren(title, description);
    }

    #renderIllustration(screen) {
        const container = this.#elements.illustration;

        container.replaceChildren();
        container.hidden = !screen.illustration;

        if (!screen.illustration) {
            return;
        }

        const image = document.createElement("img");

        image.src = screen.illustration;
        image.alt = screen.illustrationAlt
            ? t(screen.illustrationAlt)
            : "";

        container.append(image);
    }

    nextPage() {
        this.#pagination.next();
    }

    previousPage() {
        this.#pagination.previous();
    }

    resetPagination() {
        this.#pagination.reset();
    }
}