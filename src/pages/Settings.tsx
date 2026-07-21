import { useNavigation } from "@react-navigation/native";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { TNavigationScreenProps } from "../AppRoutes";
import { Button } from "../shared/components/Button";
import { Theme } from "../shared/themes/Theme";
import { MaterialIcons } from "@expo/vector-icons";
import { Text } from "../shared/components/Text";
import { useState } from "react";

export function SettingsPage() {
  const navigation = useNavigation<TNavigationScreenProps>();

  const [focusPeriod, setFocusPeriod] = useState<15 | 25 | 35>(25);
  const [shortPause, setShortPause] = useState<3 | 5 | 7>(5);
  const [longPause, setLongPause] = useState<10 | 15 | 20>(15);
  const [showNotification, setShowNotification] = useState<boolean>(true);

  return (
    <View style={styles.mainContainer}>
      <Button
        variant="icon"
        icon={
          <MaterialIcons name="close" size={28} color={Theme.colors.text} />
        }
        onPress={() => navigation.goBack()}
        style={styles.goBackButton}
        text=""
      ></Button>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text size="titleLg" text="Configurações" />
        </View>

        <View style={styles.formContainer}>
          <View style={styles.formFieldContainer}>
            <Text text="Período de foco" />
            <View style={styles.formFieldButtons}>
              <Button
                variant={focusPeriod === 15 ? "default" : "secondary"}
                text="15 min"
                onPress={() => setFocusPeriod(15)}
              />
              <Button
                variant={focusPeriod === 25 ? "default" : "secondary"}
                text="25 min"
                onPress={() => setFocusPeriod(25)}
              />
              <Button
                variant={focusPeriod === 35 ? "default" : "secondary"}
                text="35 min"
                onPress={() => setFocusPeriod(35)}
              />
            </View>
          </View>
        </View>
        <View style={styles.formContainer}>
          <View style={styles.formFieldContainer}>
            <Text text="Pausa curta" />
            <View style={styles.formFieldButtons}>
              <Button
                text="3 min"
                variant={shortPause === 3 ? "default" : "secondary"}
                onPress={() => setShortPause(3)}
              />
              <Button
                text="5 min"
                variant={shortPause === 5 ? "default" : "secondary"}
                onPress={() => setShortPause(5)}
              />
              <Button
                text="7 min"
                variant={shortPause === 7 ? "default" : "secondary"}
                onPress={() => setShortPause(7)}
              />
            </View>
          </View>
        </View>
        <View style={styles.formContainer}>
          <View style={styles.formFieldContainer}>
            <Text text="Pausa longa" />
            <View style={styles.formFieldButtons}>
              <Button
                text="10 min"
                variant={longPause === 10 ? "default" : "secondary"}
                onPress={() => setLongPause(10)}
              />
              <Button
                text="15 min"
                variant={longPause === 15 ? "default" : "secondary"}
                onPress={() => setLongPause(15)}
              />
              <Button
                text="20 min"
                variant={longPause === 20 ? "default" : "secondary"}
                onPress={() => setLongPause(20)}
              />
            </View>
          </View>
        </View>
        <View style={styles.formContainer}>
          <View style={styles.formFieldContainer}>
            <Text text="Notificações" />
            <View style={styles.formFieldButtons}>
              <Button
                text="Ativado"
                variant={showNotification === true ? "default" : "secondary"}
                onPress={() => setShowNotification(true)}
              />
              <Button
                text="Desativado"
                variant={showNotification === false ? "default" : "secondary"}
                onPress={() => setShowNotification(false)}
              />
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
