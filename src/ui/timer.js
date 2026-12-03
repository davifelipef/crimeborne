import { formatTime } from "../utils/time.js";

export function renderTimer(container, timer) {
    const indicator = document.createElement("div");

    indicator.className = "timer-indicator";
    indicator.dataset.variant = timer.variant ?? "warning";

    const header = document.createElement("div");
    header.className = "timer-header";

    const info = document.createElement("div");
    info.className = "timer-info";

    const status = document.createElement("span");
    status.className = "timer-status";
    status.textContent = timer.status ?? "";

    const label = document.createElement("span");
    label.className = "timer-label";
    label.textContent = timer.label ?? timer.id;

    const value = document.createElement("span");
    value.className = "timer-value";
    value.textContent = formatTime(timer.remaining);

    const progress = document.createElement("progress");

    progress.className = "timer-progress";
    progress.max = timer.duration;
    progress.value = timer.remaining;

    progress.setAttribute(
        "aria-label",
        timer.label ?? timer.id
    );

    info.append(status, label);
    header.append(info, value);
    indicator.append(header, progress);

    container.replaceChildren(indicator);
}