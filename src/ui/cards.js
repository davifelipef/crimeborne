import { t } from "../i18n/i18n.js";

export function renderCards(container, actions, onAction) {
    const cards = actions.map(action => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "action-card";
        button.dataset.action = action.id;

        if (action.payload?.choiceId) {
            button.dataset.choiceId =
                action.payload.choiceId;
        }

        button.disabled = Boolean(action.disabled);

        const label = document.createElement("span");
        label.className = "action-card-label";
        label.textContent = t(action.label);

        if (action.completed) {
            button.classList.add("completed");

            const check = document.createElement("span");

            check.className = "action-card-check";
            check.textContent = " ✓";

            label.append(check);
        }

        if (action.running && action.execution) {
            button.classList.add("running");

            button.setAttribute("aria-busy", "true");

            const fill = document.createElement("span");
            fill.className = "action-card-fill";

            fill.setAttribute("aria-hidden", "true");

            const duration =
                action.execution.duration * 1000;

            const elapsed = Math.min(
                duration,
                Math.max(
                    0,
                    Date.now() - action.execution.startedAt
                )
            );

            fill.style.setProperty(
                "--action-duration",
                `${duration}ms`
            );

            fill.style.setProperty(
                "--action-elapsed",
                `${-elapsed}ms`
            );

            button.append(fill);
        }

        button.append(label);

        button.addEventListener("click", () => {
            onAction(
                action.id,
                action.payload ?? {}
            );
        });

        return button;
    });

    container.replaceChildren(...cards);
}