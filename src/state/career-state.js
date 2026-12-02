export function createCareerState() {
    return {
        notoriety: 0,

        crimesCommitted: 0,
        successfulCrimes: 0,
        failedCrimes: 0,
        abandonedCrimes: 0,

        arrests: 0,

        totalLootCollected: 0,
        totalLootRetained: 0,
        totalLootLost: 0,

        history: []
    };
}