import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TNavigationScreenProps } from "../AppRoutes";
import { Button } from "../shared/components/Button";
import { CircularProgress } from "../shared/components/CircularProgress";
import { Theme } from "../shared/themes/Theme";
import { MaterialIcons } from "@expo/vector-icons";

export function HomePage() {
  const navigation = useNavigation<TNavigationScreenProps>();
  return (
    <View style={styles.mainContainer}>
      <TouchableOpacity
        style={styles.settingsButton}
        onPress={() => navigation.navigate("Settings")}
      >
        <MaterialIcons size={28} color={Theme.colors.text} name="settings" />
      </TouchableOpacity>
      <View style={styles.container}>
        <View style={styles.titleGroup}>
          <View style={styles.titleContainer}>
            <Text style={styles.titleText}>Pomodoro</Text>
          </View>

          <View style={styles.stateContainer}>
            <Text style={styles.stateText}>Hora de se concentrar</Text>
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
          <Text style={styles.pomodorosText}>Pomodoros: </Text>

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
  titleText: {
    color: Theme.colors.text,
    fontSize: Theme.fontSizes.titleLg,
    fontFamily: Theme.fonts.lexendDecaBold,
  },
  stateContainer: { alignItems: "center" },
  stateText: {
    color: Theme.colors.text,
    fontSize: Theme.fontSizes.body,
    fontFamily: Theme.fonts.lexendDecaRegular,
  },
  pomodorosContainer: {
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    justifyContent: "center",
  },
  pomodorosText: {
    color: Theme.colors.text,
    fontSize: Theme.fontSizes.body,
    fontFamily: Theme.fonts.lexendDecaRegular,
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
