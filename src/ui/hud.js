import { t, getLanguage } from "../i18n/i18n.js";

export function renderHUD(container, state, onCareerClick) {
    const { player, career } = state;

    const money = document.createElement("span");
    money.className = "hud-money";
    money.textContent = `$${player.money.toLocaleString(
        getLanguage()
    )}`;

    const wanted = document.createElement("div");
    wanted.className = "hud-wanted";

    wanted.setAttribute(
        "aria-label",
        t("hud.wanted", { level: player.wantedLevel })
    );

    for (let i = 1; i <= 5; i++) {
        const star = document.createElement("span");

        star.className = "wanted-star";
        star.textContent = "★";
        star.setAttribute("aria-hidden", "true");

        if (i <= player.wantedLevel) {
            star.classList.add("active");
        }

        wanted.append(star);
    }

    const top = document.createElement("div");
    top.className = "hud-top";
    top.append(money, wanted);

    const careerLabel = document.createElement("div");
    careerLabel.className = "career-label";

    const label = document.createElement("span");
    label.textContent = t("hud.career");

    const value = document.createElement("span");
    value.textContent = `${career.notoriety}%`;

    careerLabel.append(label, value);

    const progress = document.createElement("progress");
    progress.className = "career-progress";
    progress.max = 100;
    progress.value = career.notoriety;

    progress.setAttribute(
        "aria-label",
        t("hud.career")
    );

    const careerButton = document.createElement("button");

    careerButton.type = "button";
    careerButton.className = "hud-career-button";

    careerButton.setAttribute(
        "aria-label",
        t("career.open")
    );

    careerButton.disabled =
        state.screen !== "planning" &&
        state.screen !== "exploration";

    careerButton.addEventListener("click", onCareerClick);

    careerButton.append(
        careerLabel,
        progress
    );

    container.replaceChildren(
        top,
        careerButton
    );
}