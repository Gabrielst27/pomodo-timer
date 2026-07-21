import {
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";
import { Theme } from "../themes/Theme";
import { Text } from "./Text";
import { MaterialIcons } from "@expo/vector-icons";
import { ReactNode } from "react";

type ButtonProps = {
  text: string;
  variant?: "default" | "secondary" | "icon";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
} & TouchableOpacityProps;

export function Button({
  text,
  variant = "default",
  icon,
  iconPosition = "left",
  style,
  ...props
}: ButtonProps) {
  return (
    <TouchableOpacity
      {...props}
      style={[
        variant === "default"
          ? styles.defaultButton
          : variant === "icon"
            ? styles.iconButton
            : styles.secondaryButton,
        style,
      ]}
    >
      {!!icon && iconPosition === "left" && icon}
      <Text text={text} />
      {!!icon && iconPosition === "right" && icon}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  defaultButton: {
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 55,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButton: {
    borderWidth: 2,
    borderColor: Theme.colors.primary,
    borderRadius: 55,
    paddingHorizontal: 24,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  iconButton: {},
});
