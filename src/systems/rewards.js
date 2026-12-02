import { OUTCOMES } from "../data/outcomes.js";

const RETENTION_RATES = Object.freeze({
    [OUTCOMES.SUCCESS]: 1,
    [OUTCOMES.ARRESTED]: 0.5,
    [OUTCOMES.ABORTED]: 0,
    [OUTCOMES.DEAD]: 0
});

export function calculateSettlement(state, outcome) {
    if (!Object.hasOwn(RETENTION_RATES, outcome)) {
        throw new Error(`Unknown outcome: ${outcome}`);
    }

    const moneyBefore = state.player.money;
    const collected = state.mission.loot.money;

    const retentionRate = RETENTION_RATES[outcome];

    const retained = Math.floor(
        collected * retentionRate
    );

    const lost = collected - retained;

    const previousMoneyLost =
        outcome === OUTCOMES.DEAD
            ? moneyBefore
            : 0;

    return {
        collected,
        retained,
        lost,
        previousMoneyLost,
        moneyBefore,

        moneyAfter:
            moneyBefore - previousMoneyLost + retained
    };
}

export function applySettlement(state, outcome) {
    if (state.mission.settlement !== null) {
        throw new Error("Mission already settled.");
    }

    const settlement = calculateSettlement(
        state,
        outcome
    );

    state.player.money = settlement.moneyAfter;
    state.mission.settlement = settlement;

    return settlement;
}