import { Text as BaseText, StyleSheet } from "react-native";
import { Theme } from "../themes/Theme";

type TextProps = {
  text: string;
  weight?: "regular" | "bold";
  size?: "body" | "title" | "titleLg" | "label";
};

export function Text({ text, weight = "regular", size = "body" }: TextProps) {
  return (
    <BaseText
      style={[
        weight === "regular" ? styles.fontRegular : styles.fontBold,
        size === "body"
          ? styles.body
          : size === "label"
            ? styles.label
            : size === "title"
              ? styles.title
              : styles.titleLg,
      ]}
    >
      {text}
    </BaseText>
  );
}

const styles = StyleSheet.create({
  fontRegular: {
    color: Theme.colors.text,
    fontFamily: Theme.fonts.lexendDecaRegular,
  },
  fontBold: {
    color: Theme.colors.text,
    fontFamily: Theme.fonts.lexendDecaBold,
  },
  titleLg: {
    color: Theme.colors.text,
    fontSize: Theme.fontSizes.titleLg,
  },
  title: {
    color: Theme.colors.text,
    fontSize: Theme.fontSizes.title,
  },
  body: {
    color: Theme.colors.text,
    fontSize: Theme.fontSizes.body,
  },
  label: {
    color: Theme.colors.text,
    fontSize: Theme.fontSizes.label,
  },
});
