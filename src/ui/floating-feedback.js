import { getLanguage } from "../i18n/i18n.js";

const FEEDBACK_DURATION = 1200;

function formatSignedMoney(value) {
    const sign = value > 0 ? "+" : "−";

    return `${sign}$${Math.abs(value).toLocaleString(
        getLanguage()
    )}`;
}

function formatSignedPercentage(value) {
    const sign = value > 0 ? "+" : "−";

    return `${sign}${Math.abs(value)}%`;
}

function createFeedback(text, variant, x, y) {
    const element = document.createElement("span");

    element.className = "floating-feedback";
    element.dataset.variant = variant;
    element.textContent = text;

    element.style.left = `${x}px`;
    element.style.top = `${y}px`;

    element.style.setProperty(
        "--feedback-duration",
        `${FEEDBACK_DURATION}ms`
    );

    element.setAttribute("aria-hidden", "true");

    document.body.append(element);

    const remove = () => {
        element.remove();
    };

    element.addEventListener(
        "animationend",
        remove,
        { once: true }
    );

    // Fallback caso a animação seja interrompida.
    setTimeout(
        remove,
        FEEDBACK_DURATION + 100
    );
}

export function getFeedbackOrigin(choiceId) {
    const card = [
        ...document.querySelectorAll(
            "#actions [data-choice-id]"
        )
    ].find(element =>
        element.dataset.choiceId === choiceId
    );

    if (!card) {
        return null;
    }

    const rect = card.getBoundingClientRect();

    return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        width: rect.width
    };
}

export function showFloatingFeedback(
    origin,
    changes
) {
    if (!origin || !changes) {
        return;
    }

    const entries = [];

    if (changes.money) {
        entries.push({
            text: formatSignedMoney(changes.money),
            variant: changes.money > 0
                ? "positive"
                : "negative"
        });
    }

    if (changes.notoriety) {
        entries.push({
            text: formatSignedPercentage(
                changes.notoriety
            ),
            variant: changes.notoriety > 0
                ? "negative"
                : "positive"
        });
    }

    const spacing = Math.min(
        origin.width * 0.4,
        64
    );

    entries.forEach((entry, index) => {
        const offset =
            (index - (entries.length - 1) / 2) *
            spacing;

        createFeedback(
            entry.text,
            entry.variant,
            origin.x + offset,
            origin.y
        );
    });
}

export function clearFloatingFeedback() {
    document
        .querySelectorAll(".floating-feedback")
        .forEach(element => element.remove());
}