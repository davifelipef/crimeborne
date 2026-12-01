import { ITEMS } from "../data/items/index.js";

export function getItemDefinition(itemId) {
    if (!Object.hasOwn(ITEMS, itemId)) {
        throw new Error(`Unknown item: ${itemId}`);
    }

    return ITEMS[itemId];
}

export function getItemQuantity(inventory, itemId) {
    return inventory
        .filter(item => item.itemId === itemId)
        .reduce((total, item) => total + item.quantity, 0);
}

export function hasItem(inventory, itemId, quantity = 1) {
    return getItemQuantity(inventory, itemId) >= quantity;
}

export function addItem(inventory, itemId, quantity = 1) {
    const definition = getItemDefinition(itemId);

    validateQuantity(quantity);

    const updated = structuredClone(inventory);

    if (definition.stackable) {
        const existing = updated.find(
            item => item.itemId === itemId
        );

        if (existing) {
            existing.quantity += quantity;
        } else {
            updated.push({ itemId, quantity });
        }
    } else {
        for (let i = 0; i < quantity; i++) {
            updated.push({
                itemId,
                quantity: 1
            });
        }
    }

    return updated;
}

export function removeItem(inventory, itemId, quantity = 1) {
    getItemDefinition(itemId);
    validateQuantity(quantity);

    if (!hasItem(inventory, itemId, quantity)) {
        throw new Error(`Insufficient items: ${itemId}`);
    }

    const updated = structuredClone(inventory);

    let remaining = quantity;

    for (const item of updated) {
        if (item.itemId !== itemId || remaining === 0) {
            continue;
        }

        const removed = Math.min(item.quantity, remaining);

        item.quantity -= removed;
        remaining -= removed;
    }

    return updated.filter(item => item.quantity > 0);
}

function validateQuantity(quantity) {
    if (!Number.isSafeInteger(quantity) || quantity <= 0) {
        throw new Error("Invalid item quantity.");
    }
}