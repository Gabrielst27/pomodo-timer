import notifee, { AuthorizationStatus } from "@notifee/react-native";
import { Alert } from "react-native";

notifee.onBackgroundEvent(async (event) => {
  console.log("BACKGROUND", event);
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
      timeoutAfter: 5000,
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
