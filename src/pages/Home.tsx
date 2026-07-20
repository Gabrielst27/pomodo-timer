import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View } from "react-native";
import { TNavigationScreenProps } from "../AppRoutes";
import { Theme } from "../shared/themes/Theme";

export function HomePage() {
  const navigation = useNavigation<TNavigationScreenProps>();
  return (
    <View>
      <Text
        style={{ fontFamily: "LexendDecaRegular", color: Theme.colors.text }}
      >
        Home page
      </Text>
      <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
        <Text style={{ color: Theme.colors.text }}>Settings</Text>
      </TouchableOpacity>
    </View>
  );
}
