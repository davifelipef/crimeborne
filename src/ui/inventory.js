import { t } from "../i18n/i18n.js";
import { getItemDefinition } from "../systems/inventory.js";

export function renderInventory(container, inventory) {
    const list = document.createElement("ul");

    list.className = "inventory-list";

    if (inventory.length === 0) {
        const message = document.createElement("p");

        message.className = "inventory-empty";
        message.textContent = t("inventory.empty");

        container.replaceChildren(message);

        return;
    }

    for (const item of inventory) {
        const definition = getItemDefinition(item.itemId);

        const entry = document.createElement("li");
        entry.className = "inventory-item";

        const info = document.createElement("div");
        info.className = "inventory-item-info";

        const name = document.createElement("strong");
        name.textContent = t(definition.name);

        const description = document.createElement("span");
        description.className = "inventory-item-description";
        description.textContent = t(definition.description);

        const quantity = document.createElement("span");
        quantity.className = "inventory-item-quantity";
        quantity.textContent = `×${item.quantity}`;

        info.append(name, description);
        entry.append(info, quantity);

        list.append(entry);
    }

    container.replaceChildren(list);
}