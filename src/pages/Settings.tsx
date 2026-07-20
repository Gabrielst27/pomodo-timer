import { useNavigation } from "@react-navigation/native";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { TNavigationScreenProps } from "../AppRoutes";
import { Button } from "../shared/components/Button";
import { Theme } from "../shared/themes/Theme";
import { MaterialIcons } from "@expo/vector-icons";
import { Text } from "../shared/components/Text";

export function SettingsPage() {
  const navigation = useNavigation<TNavigationScreenProps>();
  return (
    <View style={styles.mainContainer}>
      <TouchableOpacity
        style={styles.goBackButton}
        onPress={() => navigation.goBack()}
      >
        <MaterialIcons size={28} color={Theme.colors.text} name="close" />
      </TouchableOpacity>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text size="titleLg" text="Configurações" />
        </View>

        <View style={styles.formContainer}>
          <View style={styles.formFieldContainer}>
            <Text text="Período de foco" />
            <View style={styles.formFieldButtons}>
              <Button text="15 min" />
              <Button variant="secondary" text="25 min" />
              <Button variant="secondary" text="35 min" />
            </View>
          </View>
        </View>
        <View style={styles.formContainer}>
          <View style={styles.formFieldContainer}>
            <Text text="Pausa curta" />
            <View style={styles.formFieldButtons}>
              <Button text="3 min" />
              <Button variant="secondary" text="5 min" />
              <Button variant="secondary" text="7 min" />
            </View>
          </View>
        </View>
        <View style={styles.formContainer}>
          <View style={styles.formFieldContainer}>
            <Text text="Pausa longa" />
            <View style={styles.formFieldButtons}>
              <Button text="10 min" />
              <Button variant="secondary" text="15 min" />
              <Button variant="secondary" text="20 min" />
            </View>
          </View>
        </View>
        <View style={styles.formContainer}>
          <View style={styles.formFieldContainer}>
            <Text text="Notificações" />
            <View style={styles.formFieldButtons}>
              <Button text="Ativado" />
              <Button variant="secondary" text="Desativado" />
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 16,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  container: {
    gap: 36,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  goBackButton: { alignSelf: "flex-end" },
  formContainer: {
    justifyContent: "center",
    gap: 16,
    width: "100%",
  },
  formFieldContainer: { justifyContent: "center", gap: 8, width: "100%" },
  formFieldButtons: {
    flexDirection: "row",
    gap: 8,
    justifyContent: "space-between",
    width: "100%",
  },
  titleContainer: { alignItems: "center" },
  titleText: {
    color: Theme.colors.text,
    fontSize: Theme.fontSizes.titleLg,
    fontFamily: Theme.fonts.lexendDecaBold,
  },
});
