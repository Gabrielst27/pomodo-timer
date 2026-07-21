import { useNavigation } from "@react-navigation/native";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { TNavigationScreenProps } from "../AppRoutes";
import { Button } from "../shared/components/Button";
import { CircularProgress } from "../shared/components/CircularProgress";
import { Theme } from "../shared/themes/Theme";
import { MaterialIcons } from "@expo/vector-icons";
import { Text } from "../shared/components/Text";

export function HomePage() {
  const navigation = useNavigation<TNavigationScreenProps>();
  return (
    <View style={styles.mainContainer}>
      <Button
        variant="icon"
        icon={
          <MaterialIcons name="settings" size={28} color={Theme.colors.text} />
        }
        onPress={() => navigation.navigate("Settings")}
        style={styles.settingsButton}
        text=""
      ></Button>
      <View style={styles.container}>
        <View style={styles.titleGroup}>
          <View style={styles.titleContainer}>
            <Text size="titleLg" text="Pomodoro" />
          </View>

          <View style={styles.stateContainer}>
            <Text text="Hora de se concentrar" />
            {/* <Text style={styles.stateText}>Pausa curta</Text>
          <Text style={styles.stateText}>Pausa longa</Text>
          <Text style={styles.stateText}>Cronômetro em pausa</Text> */}
          </View>

          <View style={styles.progressContainer}>
            <CircularProgress />
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button text="Iniciar" />
        </View>

        {/* <View style={styles.buttonContainer}>
        <Button text="Pausar" />
        <Button text="Parar" variant="secondary" />
      </View>

      <View style={styles.buttonContainer}>
        <Button text="Continuar" />
        <Button text="Reiniciar" variant="secondary" />
      </View> */}

        <View style={styles.pomodorosContainer}>
          <Text text="Pomodoros:" />

          <View style={styles.pomodorosIndicator} />
          <View style={styles.pomodorosIndicator} />
          <View style={styles.pomodorosIndicator} />
          <View style={styles.pomodorosIndicator} />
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
