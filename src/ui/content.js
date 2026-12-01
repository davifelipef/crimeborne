import { renderInventory } from "./inventory.js";
import { renderMissionPlanning } from "./mission-planning.js";
import { renderMissionExecution } from "./mission-execution.js";
import { renderMissionResolution } from "./mission-resolution.js";

const CONTENT_RENDERERS = Object.freeze({
    inventory: (container, state) => {
        renderInventory(
            container,
            state.player.inventory
        );
    },

    "mission-planning": renderMissionPlanning,
    "mission-execution": renderMissionExecution,
    "mission-resolution": renderMissionResolution
});

export function renderContent(
    container,
    contentId,
    state,
    context = {}
) {
    container.replaceChildren();

    if (!contentId) {
        return;
    }

    if (!Object.hasOwn(CONTENT_RENDERERS, contentId)) {
        throw new Error(`Unknown content: ${contentId}`);
    }

    CONTENT_RENDERERS[contentId](
        container,
        state,
        context
    );
}