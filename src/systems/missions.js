import { CRIMES } from "../data/crimes/index.js";
import { hasItem } from "./inventory.js";

export function getCrimeDefinition(crimeId) {
    if (!Object.hasOwn(CRIMES, crimeId)) {
        throw new Error(`Unknown crime: ${crimeId}`);
    }

    return CRIMES[crimeId];
}

export function getAvailableCrimes() {
    return Object.values(CRIMES);
}

export function meetsCrimeRequirements(player, crimeId) {
    const crime = getCrimeDefinition(crimeId);

    return crime.requirements.every(requirement =>
        hasItem(
            player.inventory,
            requirement.itemId,
            requirement.quantity
        )
    );
}