import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import {
  LexendDeca_400Regular,
  LexendDeca_700Bold,
} from "@expo-google-fonts/lexend-deca";
import { useEffect } from "react";
import { AppRoutes } from "./AppRoutes";
import { SafeAreaView } from "react-native-safe-area-context";
import { Theme } from "./shared/themes/Theme";
import { StatusBar } from "expo-status-bar";

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [loaded, error] = useFonts({
    LexendDecaRegular: LexendDeca_400Regular,
    LexendDecaBold: LexendDeca_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hide();
    }
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: Theme.colors.background }}>
      <StatusBar style="light" />
      <AppRoutes />
    </SafeAreaView>
  );
}
