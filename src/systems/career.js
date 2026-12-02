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