import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View } from "react-native";
import { TNavigationScreenProps } from "../AppRoutes";

export function HomePage() {
  const navigation = useNavigation<TNavigationScreenProps>();
  return (
    <View>
      <Text style={{ fontFamily: "LexendDecaRegular" }}>Home page</Text>
      <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
        <Text>Settings</Text>
      </TouchableOpacity>
    </View>
  );
}
