import { t, getLanguage } from "../i18n/i18n.js";

function formatMoney(value) {
    return `$${value.toLocaleString(getLanguage())}`;
}

function createResultRow(label, value, className = "") {
    const row = document.createElement("div");
    row.className = "result-row";

    const name = document.createElement("span");
    name.textContent = t(label);

    const amount = document.createElement("strong");
    amount.textContent = value;

    if (className) {
        amount.classList.add(className);
    }

    row.append(name, amount);

    return row;
}

export function renderMissionResolution(container, state) {
    const { outcome, settlement } = state.mission;

    if (!outcome || !settlement) {
        container.replaceChildren();
        return;
    }

    const panel = document.createElement("div");
    panel.className = "mission-panel";

    const title = document.createElement("h2");
    title.textContent = t(`mission.outcome.${outcome}`);

    panel.append(
        title,

        createResultRow(
            "mission.collected",
            formatMoney(settlement.collected)
        ),

        createResultRow(
            "mission.retained",
            `+${formatMoney(settlement.retained)}`,
            "result-positive"
        ),

        createResultRow(
            "mission.lost",
            `-${formatMoney(settlement.lost)}`,
            "result-negative"
        )
    );

    if (settlement.previousMoneyLost > 0) {
        panel.append(
            createResultRow(
                "mission.previousMoneyLost",
                `-${formatMoney(settlement.previousMoneyLost)}`,
                "result-negative"
            )
        );
    }

    panel.append(
        createResultRow(
            "mission.finalBalance",
            formatMoney(settlement.moneyAfter),
            "result-total"
        )
    );

    const notorietyGained = state.mission.notorietyGained;

    panel.append(
        createResultRow(
            "mission.notorietyGained",
            `${notorietyGained > 0 ? "+" : ""}${notorietyGained}%`,
            "result-notoriety"
        )
    );

    container.replaceChildren(panel);
}