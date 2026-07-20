import { useNavigation } from "@react-navigation/native";
import { Text, TouchableOpacity, View } from "react-native";

export function HomePage() {
  const navigation = useNavigation<any>();
  return (
    <View>
      <Text style={{ fontFamily: "LexendDecaRegular" }}>Home page</Text>
      <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
        <Text>Settings</Text>
      </TouchableOpacity>
    </View>
  );
}
