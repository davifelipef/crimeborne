import { renderInventory } from "./inventory.js";
import { renderMissionPlanning } from "./mission-planning.js";

const CONTENT_RENDERERS = Object.freeze({
    inventory: (container, state) => {
        renderInventory(container, state.player.inventory);
    },

    "mission-planning": renderMissionPlanning
});

export function renderContent(container, contentId, state) {
    container.replaceChildren();

    if (!contentId) {
        return;
    }

    if (!Object.hasOwn(CONTENT_RENDERERS, contentId)) {
        throw new Error(`Unknown content: ${contentId}`);
    }

    CONTENT_RENDERERS[contentId](container, state);
}