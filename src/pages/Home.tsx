import { useNavigation } from "@react-navigation/native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TNavigationScreenProps } from "../AppRoutes";
import { Theme } from "../shared/themes/Theme";
import { Button } from "../shared/components/Button";

export function HomePage() {
  const navigation = useNavigation<TNavigationScreenProps>();
  return (
    <View>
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
});
