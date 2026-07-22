import { AppStateModel } from "../../models/app-state.model";

export function updateStateByElapsedTime(
  appState: AppStateModel,
): AppStateModel {
  if (!appState.isRunning || appState.isPaused) return appState;

  const now = Date.now();
  const elapsedSeconds = Math.floor((now - (appState.time ?? now)) / 1000);
  if (elapsedSeconds <= 0) return appState;

  let step = appState.step;
  let currentStatus = appState.currentStatus;
  const remaining = appState.counter;
  let timeLeft = remaining - elapsedSeconds;

  const advance = () => {
    switch (appState.currentStatus) {
      case "focus": {
        if (step < 4) {
          step = step + 1;
          currentStatus = "short_break";
          return appState.currentShortBreakTime;
        } else {
          step = 1;
          currentStatus = "long_break";
          return appState.currentLongBreakTime;
        }
      }
      case "long_break":
      case "short_break": {
        currentStatus = "focus";
        return appState.currentFocusTime;
      }
    }
  };

  while (timeLeft <= 0) {
    const overflow = Math.abs(timeLeft);
    const nextTime = advance();
    timeLeft = nextTime - overflow;
  }

  return {
    ...appState,
    step,
    currentStatus,
    counter: timeLeft,
  };
}
