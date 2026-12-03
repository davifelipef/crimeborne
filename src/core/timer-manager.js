import { EVENTS } from "../data/events.js";

export class TimerManager {
    #timers = new Map();
    #events;
    #processing = false;

    constructor(events) {
        this.#events = events;
    }

    start(timerId, duration, priority = 0) {
        if (
            !Number.isSafeInteger(duration) ||
            duration <= 0
        ) {
            throw new Error("Invalid timer duration.");
        }

        if (this.#timers.has(timerId)) {
            throw new Error(`Timer already exists: ${timerId}`);
        }

        const startedAt = Date.now();

        const timer = {
            id: timerId,
            duration,
            priority,
            startedAt,
            endsAt: startedAt + duration * 1000,
            remaining: duration,
            intervalId: null
        };

        this.#timers.set(timerId, timer);

        timer.intervalId = setInterval(() => {
            this.synchronize();
        }, 100);

        this.#events.emit(
            EVENTS.TIMER_STARTED,
            this.get(timerId)
        );
    }

    synchronize() {
        if (this.#processing) {
            return;
        }

        this.#processing = true;

        try {
            while (true) {
                const now = Date.now();

                const expired = [...this.#timers.values()]
                    .filter(timer => timer.endsAt <= now)
                    .sort((a, b) =>
                        a.endsAt - b.endsAt ||
                        b.priority - a.priority
                    );

                if (expired.length === 0) {
                    break;
                }

                const timer = expired[0];

                clearInterval(timer.intervalId);
                this.#timers.delete(timer.id);

                const snapshot = this.#snapshot(timer, 0);

                this.#events.emit(
                    EVENTS.TIMER_TICK,
                    snapshot
                );

                this.#events.emit(
                    EVENTS.TIMER_COMPLETED,
                    snapshot
                );
            }

            for (const timer of this.#timers.values()) {
                const remaining = this.#remaining(timer);

                if (remaining === timer.remaining) {
                    continue;
                }

                timer.remaining = remaining;

                this.#events.emit(
                    EVENTS.TIMER_TICK,
                    this.#snapshot(timer, remaining)
                );
            }
        } finally {
            this.#processing = false;
        }
    }

    #remaining(timer) {
        return Math.max(
            0,
            Math.ceil(
                (timer.endsAt - Date.now()) / 1000
            )
        );
    }

    #snapshot(timer, remaining) {
        return {
            id: timer.id,
            duration: timer.duration,
            startedAt: timer.startedAt,
            endsAt: timer.endsAt,
            remaining
        };
    }

    get(timerId) {
        const timer = this.#timers.get(timerId);

        if (!timer) {
            return null;
        }

        return this.#snapshot(
            timer,
            this.#remaining(timer)
        );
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