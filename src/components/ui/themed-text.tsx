import { StyleSheet, Text, type TextProps } from "react-native";

import { useTheme } from "@/hooks/use-theme";

export type ThemedTextType =
  "default" | "defaultSemiBold" | "title" | "subtitle";

export type ThemedTextProps = TextProps & {
  type?: ThemedTextType;
};

/** `Text` that uses the theme's text colour and a shared typography scale. */
export function ThemedText({
  style,
  type = "default",
  ...rest
}: ThemedTextProps) {
  const { colors } = useTheme();

  return (
    <Text style={[{ color: colors.text }, styles[type], style]} {...rest} />
  );
}

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "600",
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
