import { t } from "../i18n/i18n.js";

export function renderCards(container, actions, onAction) {
    const cards = actions.map((action) => {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "action-card";
        card.dataset.action = action.id;
        card.textContent = t(action.label);
        card.disabled = action.disabled ?? false;

        card.addEventListener("click", () => {
            onAction(action.id, action.payload ?? {});
        });

        return card;
    });

    container.replaceChildren(...cards);
}