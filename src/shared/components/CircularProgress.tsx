import { AnimatedCircularProgress } from "react-native-circular-progress";
import { Theme } from "../themes/Theme";
import { StyleSheet, Text } from "react-native";

export function CircularProgress() {
  return (
    <AnimatedCircularProgress
      size={160}
      width={7}
      fill={70}
      tintColor={Theme.colors.divider}
      backgroundColor={Theme.colors.primary}
      rotation={0}
      children={() => <Text style={styles.text}>12:45</Text>}
    />
  );
}

const styles = StyleSheet.create({
  text: {
    color: Theme.colors.text,
    fontSize: Theme.fontSizes.titleLg,
    fontFamily: Theme.fonts.lexendDecaRegular,
  },
});
