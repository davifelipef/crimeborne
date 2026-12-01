import { ACTIONS } from "../data/actions.js";

export function createUIActionHandler({
    engine,
    navigation,
    settings,
    render
}) {
    return function handleUIAction(actionId) {
        if (actionId === ACTIONS.SETTINGS) {
            settings.open();
            return;
        }

        if (actionId === ACTIONS.BACK) {
            navigation.back();
            render();
            return;
        }

        if (actionId.startsWith("view:")) {
            const viewId = actionId.slice("view:".length);

            navigation.open(
                viewId,
                engine.getState().screen
            );

            render();
            return;
        }

        engine.executeAction(actionId);
    };
}