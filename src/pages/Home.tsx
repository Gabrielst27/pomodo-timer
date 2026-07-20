import { useNavigation } from "@react-navigation/native";
import { StyleSheet, View } from "react-native";
import { TNavigationScreenProps } from "../AppRoutes";
import { Button } from "../shared/components/Button";
import { CircularProgress } from "../shared/components/CircularProgress";

export function HomePage() {
  const navigation = useNavigation<TNavigationScreenProps>();
  return (
    <View>
      <View style={styles.progressContainer}>
        <CircularProgress />
      </View>

      <View style={styles.buttonContainer}>
        <Button text="Iniciar" />
      </View>

      <View style={styles.buttonContainer}>
        <Button text="Pausar" />
        <Button text="Parar" variant="secondary" />
      </View>

      <View style={styles.buttonContainer}>
        <Button text="Continuar" />
        <Button text="Reiniciar" variant="secondary" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  buttonContainer: { flexDirection: "row", justifyContent: "center", gap: 16 },
  progressContainer: { flexDirection: "row", justifyContent: "center" },
});
