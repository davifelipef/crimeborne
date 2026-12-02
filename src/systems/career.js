import { OUTCOMES } from "../data/outcomes.js";

export const MIN_NOTORIETY = 0;
export const MAX_NOTORIETY = 100;

export function changeNotoriety(current, amount) {
    if (
        !Number.isSafeInteger(current) ||
        !Number.isSafeInteger(amount)
    ) {
        throw new Error("Invalid notoriety value.");
    }

    return Math.min(
        MAX_NOTORIETY,
        Math.max(
            MIN_NOTORIETY,
            current + amount
        )
    );
}

export function recordMission(state) {
    const { mission, career } = state;

    if (!mission.outcome || !mission.settlement) {
        throw new Error("Mission has not been settled.");
    }

    if (mission.recorded) {
        throw new Error("Mission already recorded.");
    }

    const { outcome, settlement } = mission;

    career.crimesCommitted++;

    switch (outcome) {
        case OUTCOMES.SUCCESS:
            career.successfulCrimes++;
            break;

        case OUTCOMES.ABORTED:
            career.abandonedCrimes++;
            break;

        case OUTCOMES.ARRESTED:
            career.arrests++;
            career.failedCrimes++;
            break;

        case OUTCOMES.DEAD:
            career.failedCrimes++;
            break;
    }

    career.totalLootCollected += settlement.collected;
    career.totalLootRetained += settlement.retained;
    career.totalLootLost += settlement.lost;

    career.history.push({
        crimeId: mission.crimeId,
        outcome,

        timestamp: Date.now(),

        notorietyGained: mission.notorietyGained,
        notorietyAfter: career.notoriety,

        loot: {
            collected: settlement.collected,
            retained: settlement.retained,
            lost: settlement.lost
        }
    });

    mission.recorded = true;
}