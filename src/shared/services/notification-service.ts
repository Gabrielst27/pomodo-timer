import notifee, { AuthorizationStatus, EventType } from "@notifee/react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import { updateStateByElapsedTime } from "../helpers/update-state-by-elapsed-time";

notifee.onBackgroundEvent(async (event) => {
  console.log("BACKGROUND", event);

  if (event.type !== EventType.DISMISSED && event.type !== EventType.DELIVERED)
    return;

  await new Promise((resolve) => setTimeout(() => resolve({}), 1000));

  const appState = await AsyncStorage.getItem("APP_STATE").then((value) =>
    JSON.parse(value || "null"),
  );

  if (!appState) return;

  const updatedAppState = updateStateByElapsedTime(appState);

  const getMaxTime = () => {
    switch (updatedAppState.currentStatus) {
      case "focus":
        return updatedAppState.currentFocusTime;
      case "short_break":
        return updatedAppState.currentShortBreakTime;
      case "long_break":
        return updatedAppState.currentLongBreakTime;
    }
  };

  const maxTime = getMaxTime();

  await notifee.displayNotification({
    id: "pomodoro_progress",
    title: "Pomodoro",
    body: `Tempo restante: ${Math.floor(updatedAppState.counter / 60)}:${(updatedAppState.counter % 60).toString().padStart(2, "0")}`,
    android: {
      onlyAlertOnce: true,
      ongoing: true,
      channelId: "default",
      progress: {
        max: maxTime,
        current: maxTime - updatedAppState.counter,
      },
    },
  });
});

const requestPermission = async () => {
  const { authorizationStatus } = await notifee.requestPermission();
  if (authorizationStatus !== AuthorizationStatus.AUTHORIZED) {
    Alert.alert(
      "Permissão negada",
      "O aplicativo não tem permissão para mostrar notificações",
    );
  }
};

const activateNotification = async () => {
  await notifee.createChannel({ id: "default", name: "Pomodoro" });
  await notifee.displayNotification({
    id: "pomodoro_progress",
    title: "Pomodoro",
    body: "Iniciando notificações",
    android: {
      ongoing: true,
      timeoutAfter: 1000,
      channelId: "default",
      progress: {
        max: 1,
        current: 1,
        indeterminate: true,
      },
    },
  });
};

const deactivateNotification = async () => {
  await notifee.cancelAllNotifications();
};

export const NotificationService = {
  requestPermission,
  activateNotification,
  deactivateNotification,
};
