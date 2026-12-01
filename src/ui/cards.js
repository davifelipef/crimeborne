export function renderCards(container, actions, onAction) {
    const cards = actions.map((action) => {
        const card = document.createElement("button");

        card.type = "button";
        card.className = "action-card";
        card.dataset.action = action.id;
        card.textContent = action.label;
        card.disabled = action.disabled ?? false;

        card.addEventListener("click", () => {
            onAction(action.id);
        });

        return card;
    });

    container.replaceChildren(...cards);
}