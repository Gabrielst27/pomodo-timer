import { useNavigation } from "@react-navigation/native";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { TNavigationScreenProps } from "../AppRoutes";
import { Button } from "../shared/components/Button";
import { Theme } from "../shared/themes/Theme";
import { MaterialIcons } from "@expo/vector-icons";
import { Text } from "../shared/components/Text";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function SettingsPage() {
  const navigation = useNavigation<TNavigationScreenProps>();

  const [loaded, setLoaded] = useState(false);

  const [showNotification, setShowNotification] = useState<boolean>(true);
  const [focusPeriod, setFocusPeriod] = useState<15 | 25 | 35>(25);
  const [shortBreak, setShortBreak] = useState<3 | 5 | 7>(5);
  const [longBreak, setLongBreak] = useState<10 | 15 | 20>(15);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem("FOCUS_PERIOD"),
      AsyncStorage.getItem("SHOW_NOTIFICATIONS"),
      AsyncStorage.getItem("SHORT_BREAK"),
      AsyncStorage.getItem("LONG_BREAK"),
    ])
      .then(([focus, notification, short, long]) => {
        setFocusPeriod(JSON.parse(focus || "25"));
        setShowNotification(notification === "true");
        setShortBreak(JSON.parse(short || "5"));
        setLongBreak(JSON.parse(long || "15"));
      })
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem("FOCUS_PERIOD", focusPeriod.toString());
  }, [focusPeriod, loaded]);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem("SHOW_NOTIFICATIONS", showNotification.toString());
  }, [showNotification, loaded]);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem("SHORT_BREAK", shortBreak.toString());
  }, [shortBreak, loaded]);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem("LONG_BREAK", longBreak.toString());
  }, [longBreak, loaded]);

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
                variant={shortBreak === 3 ? "default" : "secondary"}
                onPress={() => setShortBreak(3)}
              />
              <Button
                text="5 min"
                variant={shortBreak === 5 ? "default" : "secondary"}
                onPress={() => setShortBreak(5)}
              />
              <Button
                text="7 min"
                variant={shortBreak === 7 ? "default" : "secondary"}
                onPress={() => setShortBreak(7)}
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
                variant={longBreak === 10 ? "default" : "secondary"}
                onPress={() => setLongBreak(10)}
              />
              <Button
                text="15 min"
                variant={longBreak === 15 ? "default" : "secondary"}
                onPress={() => setLongBreak(15)}
              />
              <Button
                text="20 min"
                variant={longBreak === 20 ? "default" : "secondary"}
                onPress={() => setLongBreak(20)}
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
