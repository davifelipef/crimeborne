import { t } from "../i18n/i18n.js";

import {
    getCrimeDefinition,
    meetsCrimeRequirements
} from "../systems/missions.js";

import {
    getItemDefinition,
    hasItem
} from "../systems/inventory.js";

export function renderMissionPlanning(container, state) {
    const crime = getCrimeDefinition(state.mission.crimeId);

    const panel = document.createElement("div");
    panel.className = "mission-panel";

    const title = document.createElement("h2");
    title.textContent = t(crime.name);

    const description = document.createElement("p");
    description.textContent = t(crime.description);

    const requirementsTitle = document.createElement("h3");
    requirementsTitle.textContent = t("mission.requirements");

    const requirements = document.createElement("ul");
    requirements.className = "mission-requirements";

    for (const requirement of crime.requirements) {
        const item = getItemDefinition(requirement.itemId);

        const available = hasItem(
            state.player.inventory,
            requirement.itemId,
            requirement.quantity
        );

        const entry = document.createElement("li");

        entry.className = available
            ? "requirement-met"
            : "requirement-unmet";

        entry.textContent =
            `${t(item.name)} ×${requirement.quantity} — ` +
            t(available
                ? "mission.available"
                : "mission.unavailable");

        requirements.append(entry);
    }

    const status = document.createElement("p");

    const ready = meetsCrimeRequirements(
        state.player,
        crime.id
    );

    status.className = ready
        ? "requirement-met"
        : "requirement-unmet";

    status.textContent = t(
        ready
            ? "mission.ready"
            : "mission.notReady"
    );

    panel.append(
        title,
        description,
        requirementsTitle,
        requirements,
        status
    );

    container.replaceChildren(panel);
}