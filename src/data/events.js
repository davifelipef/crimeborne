export const EVENTS = Object.freeze({
    STATE_CHANGED: "state:changed",
    SCREEN_CHANGED: "screen:changed",
    GAME_RESET: "game:reset",
    ACTION_EXECUTED: "action:executed",
    
    ACTION_STARTED: "action:started",
    ACTION_COMPLETED: "action:completed",
    ACTION_INTERRUPTED: "action:interrupted",

    MISSION_STARTED: "mission:started",
    MISSION_FINISHED: "mission:finished",
    MISSION_CHOICE_MADE: "mission:choice-made",

    POLICE_ALERTED: "police:alerted",
    POLICE_ARRIVED: "police:arrived",

    TIMER_STARTED: "timer:started",
    TIMER_TICK: "timer:tick",
    TIMER_COMPLETED: "timer:completed",
    TIMER_CANCELLED: "timer:cancelled"
});