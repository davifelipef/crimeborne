import { ACTIONS } from "../data/actions.js";

export function createUIActionHandler({
    engine,
    navigation,
    settings,
    render,
    nextPage,
    previousPage
}) {
    function openView(viewId) {
        navigation.open(
            viewId,
            engine.getState().screen
        );

        render();
    }

    return function handleUIAction(
        actionId,
        payload = {}
    ) {
        if (actionId === ACTIONS.SETTINGS) {
            settings.open();
            return;
        }

        if (actionId === ACTIONS.NEXT_PAGE) {
            nextPage();
            render();
            return;
        }

        if (actionId === ACTIONS.PREVIOUS_PAGE) {
            previousPage();
            render();
            return;
        }

        if (actionId === ACTIONS.BACK) {
            navigation.back();
            render();
            return;
        }

        if (actionId === ACTIONS.START_MISSION) {
            openView("mission-selection");
            return;
        }

        if (actionId === ACTIONS.SELECT_CRIME) {
            engine.executeAction(actionId, payload);
            openView("mission-planning");
            return;
        }

        if (actionId.startsWith("view:")) {
            openView(actionId.slice("view:".length));
            return;
        }

        engine.executeAction(actionId, payload);
    };
}