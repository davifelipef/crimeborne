import { EVENTS } from "../data/events.js";

export class TimerManager {
    #timers = new Map();
    #events;

    constructor(events) {
        this.#events = events;
    }

    start(timerId, duration) {
        if (!Number.isSafeInteger(duration) || duration <= 0) {
            throw new Error("Invalid timer duration.");
        }

        if (this.has(timerId)) {
            throw new Error(`Timer already running: ${timerId}`);
        }

        const startedAt = Date.now();

        const timer = {
            id: timerId,
            duration,
            startedAt,
            endsAt: startedAt + duration * 1000,
            remaining: duration,
            intervalId: null
        };

        this.#timers.set(timerId, timer);

        timer.intervalId = setInterval(() => {
            this.#tick(timerId);
        }, 100);

        this.#events.emit(
            EVENTS.TIMER_STARTED,
            this.get(timerId)
        );
    }

    #tick(timerId) {
        const timer = this.#timers.get(timerId);

        if (!timer) {
            return;
        }

        const remaining = Math.max(
            0,
            Math.ceil((timer.endsAt - Date.now()) / 1000)
        );

        if (remaining === timer.remaining) {
            return;
        }

        timer.remaining = remaining;

        const snapshot = this.get(timerId);

        if (remaining === 0) {
            clearInterval(timer.intervalId);
            this.#timers.delete(timerId);

            this.#events.emit(EVENTS.TIMER_TICK, snapshot);
            this.#events.emit(EVENTS.TIMER_COMPLETED, snapshot);

            return;
        }

        this.#events.emit(EVENTS.TIMER_TICK, snapshot);
    }

    get(timerId) {
        const timer = this.#timers.get(timerId);

        if (!timer) {
            return null;
        }

        return {
            id: timer.id,
            duration: timer.duration,
            startedAt: timer.startedAt,
            endsAt: timer.endsAt,
            remaining: Math.max(
                0,
                Math.ceil((timer.endsAt - Date.now()) / 1000)
            )
        };
    }

    has(timerId) {
        return this.#timers.has(timerId);
    }

    cancel(timerId) {
        const timer = this.#timers.get(timerId);

        if (!timer) {
            return false;
        }

        const snapshot = this.get(timerId);

        clearInterval(timer.intervalId);
        this.#timers.delete(timerId);

        this.#events.emit(
            EVENTS.TIMER_CANCELLED,
            snapshot
        );

        return true;
    }

    clear() {
        for (const timer of this.#timers.values()) {
            clearInterval(timer.intervalId);
        }

        this.#timers.clear();
    }
}