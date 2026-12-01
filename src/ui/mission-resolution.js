import { t, getLanguage } from "../i18n/i18n.js";

export function renderMissionResolution(
    container,
    state
) {
    const panel = document.createElement("div");
    panel.className = "mission-panel";

    const outcome = document.createElement("h2");

    outcome.textContent = t(
        `mission.outcome.${state.mission.outcome}`
    );

    const loot = document.createElement("p");

    loot.textContent =
        `${t("mission.loot")}: ` +
        `$${state.mission.loot.money.toLocaleString(
            getLanguage()
        )}`;

    panel.append(outcome, loot);

    container.replaceChildren(panel);
}