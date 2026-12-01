import { ACTIONS } from "./actions.js";
import { SCREENS } from "./screens.js";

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
    }
};