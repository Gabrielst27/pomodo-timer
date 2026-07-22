export type AppStateModel = {
  time: number;
  isPaused: boolean;
  isRunning: boolean;
  counter: number;
  currentStatus: "focus" | "short_break" | "long_break";
  step: 1 | 2 | 3 | 4;
  currentFocusTime: number;
  currentShortBreakTime: number;
  currentLongBreakTime: number;
};
