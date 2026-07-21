import { AnimatedCircularProgress } from "react-native-circular-progress";
import { Theme } from "../themes/Theme";
import { StyleSheet } from "react-native";
import { Text } from "./Text";

type CircularProgressProps = {
  currentCycle: number;
  counter: number;
};

export function CircularProgress({
  counter,
  currentCycle,
}: CircularProgressProps) {
  return (
    <AnimatedCircularProgress
      size={160}
      width={7}
      fill={100 - (counter / currentCycle) * 100}
      tintColor={Theme.colors.divider}
      backgroundColor={Theme.colors.primary}
      rotation={0}
      children={() => (
        <Text
          text={`${Math.floor(counter / 60)}:${(counter % 60).toString().padStart(2, "0")}`}
          size="titleLg"
        />
      )}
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
