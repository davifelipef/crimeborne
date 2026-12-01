export const MAX_WANTED_LEVEL = 5;

export function changeWantedLevel(current, amount) {
    return Math.min(
        MAX_WANTED_LEVEL,
        Math.max(0, current + amount)
    );
}