import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { AppState, StyleSheet, View } from "react-native";
import { TNavigationScreenProps } from "../AppRoutes";
import { Button } from "../shared/components/Button";
import { CircularProgress } from "../shared/components/CircularProgress";
import { Theme } from "../shared/themes/Theme";
import { MaterialIcons } from "@expo/vector-icons";
import { Text } from "../shared/components/Text";
import { useCallback, useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppStateModel } from "../models/app-state.model";
import { updateStateByElapsedTime } from "../shared/helpers/update-state-by-elapsed-time";
import { NotificationService } from "../shared/services/notification-service";

export function HomePage() {
  const navigation = useNavigation<TNavigationScreenProps>();

  const [appRunningState, setAppRunningState] = useState(AppState.currentState);

  useEffect(() => {
    const listener = AppState.addEventListener("change", setAppRunningState);
    return () => listener.remove();
  }, []);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<
    "focus" | "short_break" | "long_break"
  >("focus");
  const [currentFocusTime, setCurrentFocusTime] = useState(25 * 60);
  const [currentShortBreakTime, setCurrentShortBreakTime] = useState(5 * 60);
  const [currentLongBreakTime, setCurrentLongBreakTime] = useState(15 * 60);
  const [counter, setCounter] = useState(25 * 60);
  const [showNotification, setShowNotification] = useState(true);

  useFocusEffect(
    useCallback(() => {
      Promise.all([
        AsyncStorage.getItem("FOCUS_PERIOD"),
        AsyncStorage.getItem("SHORT_BREAK"),
        AsyncStorage.getItem("LONG_BREAK"),
        AsyncStorage.getItem("SHOW_NOTIFICATIONS"),
      ]).then(([focus, short, long, showNotification]) => {
        setCurrentFocusTime(JSON.parse(focus || "25") * 60);
        setCurrentShortBreakTime(JSON.parse(short || "5") * 60);
        setCurrentLongBreakTime(JSON.parse(long || "15") * 60);
        setCounter(JSON.parse(focus || "25") * 60);
        setShowNotification(JSON.parse(`${showNotification}` || "false"));
      });
    }, []),
  );

  useEffect(() => {
    if (!isRunning || isPaused) return;

    const intervalId = setInterval(() => {
      setCounter((prev) => {
        if (prev <= 0) return 0;
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning, isPaused]);

  useEffect(() => {
    switch (currentStatus) {
      case "focus":
        if (counter <= 0 && step < 4) {
          setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4);
          setCurrentStatus("short_break");
          setCounter(currentShortBreakTime);
        } else if (counter <= 0 && step === 4) {
          setStep(1);
          setCurrentStatus("long_break");
          setCounter(currentLongBreakTime);
        }
        break;
      case "short_break":
      case "long_break":
        if (counter <= 0) {
          setCurrentStatus("focus");
          setCounter(currentFocusTime);
        }
        break;
      default:
        break;
    }
    AsyncStorage.setItem(
      "APP_STATE",
      JSON.stringify({
        time: Date.now(),
        isPaused,
        isRunning,
        counter,
        currentStatus,
        step,
        currentFocusTime,
        currentShortBreakTime,
        currentLongBreakTime,
      }),
    );
  }, [
    step,
    isRunning,
    isPaused,
    counter,
    currentStatus,
    currentFocusTime,
    currentShortBreakTime,
    currentLongBreakTime,
  ]);

  useEffect(() => {
    AsyncStorage.getItem("APP_STATE").then((value) => {
      const appState: AppStateModel | null = JSON.parse(value || "null");
      if (!appState) return;
      const updatedAppState = updateStateByElapsedTime(appState);
      setStep(updatedAppState.step);
      setIsRunning(updatedAppState.isRunning);
      setIsPaused(updatedAppState.isPaused);
      setCounter(updatedAppState.counter);
      setCurrentStatus(updatedAppState.currentStatus);
    });
    NotificationService.requestPermission();
  }, []);

  const shouldUpdate = useRef(true);
  useEffect(() => {
    if (shouldUpdate.current) {
      shouldUpdate.current = false;

      AsyncStorage.getItem("APP_STATE").then((value) => {
        const appState: AppStateModel | null = JSON.parse(value || "null");
        if (!appState) return;
        const updatedAppState = updateStateByElapsedTime(appState);
        setStep(updatedAppState.step);
        setIsRunning(updatedAppState.isRunning);
        setIsPaused(updatedAppState.isPaused);
        setCounter(updatedAppState.counter);
        setCurrentStatus(updatedAppState.currentStatus);
      });
    }

    if (appRunningState === "background") {
      shouldUpdate.current = true;
    }
  }, [appRunningState]);

  useEffect(() => {
    if (!showNotification) {
      NotificationService.deactivateNotification();
      return;
    }
    if (appRunningState !== "active" && isRunning && !isPaused) {
      NotificationService.activateNotification();
    } else {
      NotificationService.deactivateNotification();
    }
  }, [appRunningState, isRunning, isPaused, showNotification]);

  function handleStart() {
    setIsRunning(true);
  }

  function handlePause() {
    setIsPaused(true);
  }

  function handleStop() {
    setStep(1);
    setCurrentStatus("focus");
    setIsRunning(false);
    setIsPaused(false);
    setCounter(currentFocusTime);
  }

  function handleContinue() {
    setIsPaused(false);
  }

  return (
    <View style={styles.mainContainer}>
      <Button
        disabled={isRunning}
        variant="icon"
        icon={
          <MaterialIcons name="settings" size={28} color={Theme.colors.text} />
        }
        onPress={() => navigation.navigate("Settings")}
        style={{ ...styles.settingsButton, opacity: isRunning ? 0 : 1 }}
        text=""
      ></Button>
      <View style={styles.container}>
        <View style={styles.titleGroup}>
          <View style={styles.titleContainer}>
            <Text size="titleLg" text="Pomodoro" />
          </View>

          <View style={styles.stateContainer}>
            {isRunning ? (
              isPaused ? (
                <Text text="Cronômetro em pausa" />
              ) : currentStatus === "short_break" ? (
                <Text text="Pausa curta" />
              ) : currentStatus === "long_break" ? (
                <Text text="Pausa longa" />
              ) : (
                <Text text="Hora de se concentrar" />
              )
            ) : (
              <Text text="Vamos nos concentrar?" />
            )}
          </View>

          <View style={styles.progressContainer}>
            <CircularProgress
              counter={counter}
              currentCycle={
                currentStatus === "focus"
                  ? currentFocusTime
                  : currentStatus === "short_break"
                    ? currentShortBreakTime
                    : currentLongBreakTime
              }
            />
          </View>
        </View>

        {isRunning ? (
          isPaused ? (
            <View style={styles.buttonContainer}>
              <Button text="Continuar" onPress={handleContinue} />
              <Button text="Parar" variant="secondary" onPress={handleStop} />
            </View>
          ) : (
            <View style={styles.buttonContainer}>
              <Button text="Pausar" onPress={handlePause} />
              <Button text="Parar" variant="secondary" onPress={handleStop} />
            </View>
          )
        ) : (
          <View style={styles.buttonContainer}>
            <Button text="Iniciar" onPress={handleStart} />
          </View>
        )}

        <View style={styles.pomodorosContainer}>
          <Text text="Pomodoros:" />

          <View
            style={
              step >= 2 || currentStatus === "long_break"
                ? styles.pomodorosComplete
                : styles.pomodorosIndicator
            }
          />
          <View
            style={
              step >= 3 || currentStatus === "long_break"
                ? styles.pomodorosComplete
                : styles.pomodorosIndicator
            }
          />
          <View
            style={
              step >= 4 || currentStatus === "long_break"
                ? styles.pomodorosComplete
                : styles.pomodorosIndicator
            }
          />
          <View
            style={
              currentStatus === "long_break"
                ? styles.pomodorosComplete
                : styles.pomodorosIndicator
            }
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    gap: 36,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  settingsButton: { alignSelf: "flex-end" },
  buttonContainer: { flexDirection: "row", justifyContent: "center", gap: 16 },
  progressContainer: { flexDirection: "row", justifyContent: "center" },
  titleContainer: { alignItems: "center" },
  titleGroup: { gap: 24 },
  stateContainer: { alignItems: "center" },
  pomodorosContainer: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
  },
  pomodorosIndicator: {
    width: 20,
    height: 20,
    borderRadius: "100%",
    backgroundColor: Theme.colors.divider,
  },
  pomodorosComplete: {
    width: 20,
    height: 20,
    borderRadius: "100%",
    backgroundColor: Theme.colors.primary,
  },
});
