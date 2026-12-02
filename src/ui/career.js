import { t, getLanguage } from "../i18n/i18n.js";
import { getCrimeDefinition } from "../systems/missions.js";

function formatMoney(value) {
    return `$${value.toLocaleString(getLanguage())}`;
}

function formatDate(timestamp) {
    return new Intl.DateTimeFormat(getLanguage(), {
        dateStyle: "short",
        timeStyle: "short"
    }).format(timestamp);
}

function createStat(label, value) {
    const item = document.createElement("div");
    item.className = "career-stat";

    const name = document.createElement("span");
    name.textContent = t(label);

    const amount = document.createElement("strong");
    amount.textContent = value;

    item.append(name, amount);

    return item;
}

function createHeading(label) {
    const heading = document.createElement("h3");
    heading.textContent = t(label);

    return heading;
}

function createHistoryEntry(entry) {
    const item = document.createElement("li");
    item.className = "career-history-item";

    const crime = getCrimeDefinition(entry.crimeId);

    const title = document.createElement("strong");
    title.textContent = t(crime.name);

    const outcome = document.createElement("span");
    outcome.className = "career-history-outcome";
    outcome.dataset.outcome = entry.outcome;
    outcome.textContent = t(
        `mission.outcome.${entry.outcome}`
    );

    const date = document.createElement("time");
    date.className = "career-history-date";
    date.dateTime = new Date(entry.timestamp).toISOString();
    date.textContent = formatDate(entry.timestamp);

    const notoriety = entry.notorietyGained;

    item.append(
        title,
        outcome,
        date,

        createStat(
            "mission.retained",
            formatMoney(entry.loot.retained)
        ),

        createStat(
            "mission.lost",
            formatMoney(entry.loot.lost)
        ),

        createStat(
            "mission.notorietyGained",
            `${notoriety > 0 ? "+" : ""}${notoriety}%`
        )
    );

    return item;
}

function renderCareer(container, career) {
    const content = document.createElement("div");
    content.className = "career-content";

    const successRate = career.crimesCommitted > 0
        ? Math.round(
            career.successfulCrimes /
            career.crimesCommitted * 100
        )
        : 0;

    content.append(
        createHeading("career.statistics"),

        createStat(
            "hud.career",
            `${career.notoriety}%`
        ),

        createStat(
            "career.totalCrimes",
            career.crimesCommitted
        ),

        createStat(
            "career.successfulCrimes",
            career.successfulCrimes
        ),

        createStat(
            "career.failedCrimes",
            career.failedCrimes
        ),

        createStat(
            "career.abandonedCrimes",
            career.abandonedCrimes
        ),

        createStat(
            "career.arrests",
            career.arrests
        ),

        createStat(
            "career.successRate",
            `${successRate}%`
        ),

        createHeading("career.finances"),

        createStat(
            "career.totalLootCollected",
            formatMoney(career.totalLootCollected)
        ),

        createStat(
            "career.totalLootRetained",
            formatMoney(career.totalLootRetained)
        ),

        createStat(
            "career.totalLootLost",
            formatMoney(career.totalLootLost)
        ),

        createHeading("career.history")
    );

    if (career.history.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = t("career.emptyHistory");

        content.append(empty);
    } else {
        const history = document.createElement("ul");
        history.className = "career-history";

        const entries = [...career.history].reverse();

        for (const entry of entries) {
            history.append(createHistoryEntry(entry));
        }

        content.append(history);
    }

    container.replaceChildren(content);
}

export class Career {
    #dialog;
    #engine;

    constructor(engine) {
        this.#dialog = document.querySelector(
            "#career-dialog"
        );

        this.#engine = engine;

        this.#dialog.addEventListener("click", event => {
            if (event.target !== this.#dialog) {
                return;
            }

            const rect = this.#dialog.getBoundingClientRect();

            const isOutside =
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom;

            if (isOutside) {
                this.close();
            }
        });
    }

    open() {
        if (this.#dialog.open) {
            return;
        }

        this.#render();
        this.#dialog.showModal();
        this.#dialog.scrollTop = 0;
    }

    close() {
        this.#dialog.close();
    }

    #render() {
        const state = this.#engine.getState();

        const title = document.createElement("h2");
        title.id = "career-title";
        title.textContent = t("hud.career");
        title.tabIndex = -1;
        title.setAttribute("autofocus", "");

        const content = document.createElement("div");
        renderCareer(content, state.career);

        const closeButton = document.createElement("button");
        closeButton.type = "button";
        closeButton.className = "career-close";
        closeButton.textContent = t("settings.close");

        closeButton.addEventListener("click", () => {
            this.close();
        });

        this.#dialog.replaceChildren(
            title,
            content,
            closeButton
        );
    }
}