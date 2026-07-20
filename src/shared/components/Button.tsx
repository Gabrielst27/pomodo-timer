import { StyleSheet, TouchableOpacity } from "react-native";
import { Theme } from "../themes/Theme";
import { Text } from "./Text";

type ButtonProps = {
  text: string;
  variant?: "default" | "secondary";
};

export function Button({ text, variant = "default" }: ButtonProps) {
  return (
    <TouchableOpacity
      style={
        variant === "default" ? styles.defaultButton : styles.secondaryButton
      }
    >
      <Text text={text} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  defaultButton: {
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 55,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: Theme.colors.primary,
    borderRadius: 55,
    paddingHorizontal: 24,
    paddingVertical: 8,
    alignItems: "center",
    justifyContent: "center",
  },
});
