import { EVENTS } from "../data/events.js";
import { SCREENS } from "../data/screens.js";
import { getCrimeDefinition } from "./missions.js";
import { interruptAction } from "./action-execution.js";

export const MISSION_TIMER_ID = "mission";

export function alertPolice(engine) {
    const state = engine.getState();

    if (
        state.screen !== SCREENS.EXECUTION ||
        state.mission.stage !== "execution" ||
        state.mission.policeAlerted ||
        state.mission.policeArrived
    ) {
        return false;
    }

    const crime = getCrimeDefinition(
        state.mission.crimeId
    );

    engine.updateState(state => {
        state.mission.policeAlerted = true;

        state.mission.timer = {
            duration: crime.duration,
            startedAt: Date.now(),
            active: true
        };
    });

    engine.startTimer(
        MISSION_TIMER_ID,
        crime.duration,
        1
    );

    engine.emit(EVENTS.POLICE_ALERTED, {
        crimeId: crime.id
    });

    return true;
}

export function arrivePolice(engine) {
    const state = engine.getState();

    if (
        state.screen !== SCREENS.EXECUTION ||
        state.mission.stage !== "execution" ||
        !state.mission.policeAlerted ||
        state.mission.policeArrived
    ) {
        return false;
    }

    interruptAction(engine);

    engine.cancelTimer(MISSION_TIMER_ID);

    engine.updateState(state => {
        state.mission.policeArrived = true;
        state.mission.timer.active = false;
        state.mission.step = "police-arrival";
    });

    engine.emit(EVENTS.POLICE_ARRIVED, {
        crimeId: state.mission.crimeId
    });

    return true;
}