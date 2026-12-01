import { ACTIONS } from "./actions.js";
import { SCREENS } from "./screens.js";
import { getAvailableCrimes } from "../systems/missions.js";

export const VIEW_DEFINITIONS = {
    commerce: {
        screen: SCREENS.EXPLORATION,
        title: "commerce.title",
        description: "commerce.description",
        illustration: null,
        actions: [
            {
                id: "view:weapon-shop",
                label: "shop.weapons"
            },
            {
                id: "view:grocery-store",
                label: "shop.grocery"
            },
            {
                id: "view:mechanic-shop",
                label: "shop.mechanic"
            },
            {
                id: ACTIONS.BACK,
                label: "action.back"
            }
        ]
    },

    inventory: {
        screen: SCREENS.PLANNING,
        title: "inventory.title",
        description: "inventory.description",
        illustration: null,
        content: "inventory",
        actions: [
            {
                id: ACTIONS.BACK,
                label: "action.back"
            }
        ]
    },

    vehicles: {
        screen: SCREENS.EXPLORATION,
        title: "vehicles.title",
        description: "common.comingSoon",
        illustration: null,
        actions: [
            {
                id: ACTIONS.BACK,
                label: "action.back"
            }
        ]
    },

    properties: {
        screen: SCREENS.EXPLORATION,
        title: "properties.title",
        description: "common.comingSoon",
        illustration: null,
        actions: [
            {
                id: ACTIONS.BACK,
                label: "action.back"
            }
        ]
    },

    "weapon-shop": {
        screen: SCREENS.EXPLORATION,
        title: "shop.weapons",
        description: "common.comingSoon",
        illustration: null,
        actions: [
            {
                id: ACTIONS.BACK,
                label: "action.back"
            }
        ]
    },

    "grocery-store": {
        screen: SCREENS.EXPLORATION,
        title: "shop.grocery",
        description: "common.comingSoon",
        illustration: null,
        actions: [
            {
                id: ACTIONS.BACK,
                label: "action.back"
            }
        ]
    },

    "mechanic-shop": {
        screen: SCREENS.EXPLORATION,
        title: "shop.mechanic",
        description: "common.comingSoon",
        illustration: null,
        actions: [
            {
                id: ACTIONS.BACK,
                label: "action.back"
            }
        ]
    },

    "mission-selection": {
        screen: SCREENS.PLANNING,
        title: "mission.selection.title",
        description: "mission.selection.description",
        illustration: null,

        actions: [
            ...getAvailableCrimes().map(crime => ({
                id: ACTIONS.SELECT_CRIME,
                label: crime.name,
                payload: {
                    crimeId: crime.id
                }
            })),

            {
                id: ACTIONS.BACK,
                label: "action.back"
            }
        ]
    },

    "mission-planning": {
        screen: SCREENS.PLANNING,
        title: "mission.planning.title",
        description: "mission.planning.description",
        illustration: null,
        content: "mission-planning",

        actions: [
            {
                id: ACTIONS.CONFIRM_MISSION,
                label: "action.confirmMission"
            },
            {
                id: ACTIONS.BACK,
                label: "action.back"
            }
        ]
    },
};