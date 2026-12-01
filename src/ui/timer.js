import { formatTime } from "../utils/time.js";

export function renderTimer(container, timer) {
    const indicator = document.createElement("div");

    indicator.className = "timer-indicator";

    const time = document.createElement("span");

    time.className = "timer-value";
    time.textContent = formatTime(timer.remaining);

    const progress = document.createElement("progress");

    progress.className = "timer-progress";
    progress.max = timer.duration;
    progress.value = timer.remaining;

    progress.setAttribute("aria-label", timer.label ?? timer.id);

    indicator.append(time, progress);

    container.replaceChildren(indicator);
}