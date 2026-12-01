import { SCREENS } from "../data/screens.js";
import { createPlayerState } from "./player-state.js";
import { createWorldState } from "./world-state.js";
import { createCareerState } from "./career-state.js";
import { createMissionState } from "./mission-state.js";

export function createGameState() {
    return {
        version: 1,
        screen: SCREENS.PLANNING,
        player: createPlayerState(),
        world: createWorldState(),
        career: createCareerState(),
        mission: createMissionState()
    };
}