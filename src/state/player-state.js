import { addItem } from "../systems/inventory.js";

export function createPlayerState() {
    return {
        money: 0,
        inventory: addItem([], "pistol"),
        wantedLevel: 0,
        status: "alive"
    };
}