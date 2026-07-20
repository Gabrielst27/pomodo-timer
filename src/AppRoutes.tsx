import { createStackNavigator } from "@react-navigation/stack";
import { HomePage } from "./pages/Home";
import { SettingsPage } from "./pages/Settings";
import {
  DefaultTheme,
  NavigationContainer,
  NavigationProp,
} from "@react-navigation/native";
import { Theme } from "./shared/themes/Theme";

type TScreenDefinitions = {
  Home: undefined;
  Settings: undefined;
};

const Stack = createStackNavigator();

export function AppRoutes() {
  return (
    <NavigationContainer
      theme={{
        ...DefaultTheme,
        fonts: {
          ...DefaultTheme.fonts,
          bold: {
            fontFamily: Theme.fonts.lexendDecaBold,
            fontWeight: "700",
          },
          regular: {
            fontFamily: Theme.fonts.lexendDecaRegular,
            fontWeight: "500",
          },
        },
        colors: {
          ...DefaultTheme.colors,
          background: Theme.colors.background,
          primary: Theme.colors.primary,
          text: Theme.colors.text,
          card: Theme.colors.divider,
        },
      }}
    >
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Home" component={HomePage} />
        <Stack.Screen name="Settings" component={SettingsPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export type TNavigationScreenProps = NavigationProp<TScreenDefinitions>;
