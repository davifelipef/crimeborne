import { t } from "../i18n/i18n.js";
import { renderTimer } from "./timer.js";

export function renderMissionTimer(container, timer) {
    if (!timer) {
        container.replaceChildren();
        return;
    }

    renderTimer(container, {
        ...timer,
        status: t("mission.policeAlerted"),
        label: t("mission.policeArrivalTime"),
        variant: "warning"
    });
}

export function renderMissionExecution(
    container,
    state,
    context = {}
) {
    const panel = document.createElement("div");
    panel.className = "mission-execution";

    const timerContainer = document.createElement("div");
    timerContainer.id = "mission-timer";

    renderMissionTimer(
        timerContainer,
        context.timer
    );

    panel.append(timerContainer);

    container.replaceChildren(panel);
}