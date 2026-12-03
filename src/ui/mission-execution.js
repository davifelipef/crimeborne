import { t, getLanguage } from "../i18n/i18n.js";
import { renderTimer } from "./timer.js";

export function renderMissionExecution(
    container,
    state,
    context
) {
    const panel = document.createElement("div");
    panel.className = "mission-execution";

    const timerContainer = document.createElement("div");
    timerContainer.id = "mission-timer";

    if (context.timer) {
        renderTimer(timerContainer, {
            ...context.timer,
            label: t("mission.timeRemaining")
        });
    }

    if (
        state.mission.policeAlerted &&
        !state.mission.policeArrived
    ) {
        const alert = document.createElement("p");

        alert.className = "mission-police-alert";
        alert.textContent = t("mission.policeAlerted");

        alert.setAttribute("role", "status");

        panel.append(alert);
    }

    const loot = document.createElement("div");
    loot.className = "mission-loot";

    const label = document.createElement("span");
    label.textContent = t("mission.loot");

    const value = document.createElement("strong");

    value.textContent =
        `$${state.mission.loot.money.toLocaleString(
            getLanguage()
        )}`;

    loot.append(label, value);

    panel.append(timerContainer, loot);

    container.replaceChildren(panel);
}