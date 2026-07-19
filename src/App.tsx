import { View } from "react-native";
import { HomePage } from "./pages/Home";
import * as SplashScreen from "expo-splash-screen";
import { useFonts } from "expo-font";
import {
  LexendDeca_400Regular,
  LexendDeca_700Bold,
} from "@expo-google-fonts/lexend-deca";
import { useEffect } from "react";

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
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <HomePage></HomePage>
    </View>
  );
}
