import { StyleSheet, Text, type TextProps } from "react-native";

import type { ThemeColors } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export type ThemedTextType =
  | "title"
  | "subtitle"
  | "defaultSemiBold"
  | "default"
  | "small"
  | "smallSemiBold"
  | "caption";

/** Which palette colour the text uses. */
export type ThemedTextTone = keyof Pick<
  ThemeColors,
  "text" | "muted" | "accent" | "onAccent"
>;

export type ThemedTextProps = TextProps & {
  type?: ThemedTextType;
  tone?: ThemedTextTone;
};

/** `Text` in the theme's colours, on a shared type scale. */
export function ThemedText({
  style,
  type = "default",
  tone = "text",
  ...rest
}: ThemedTextProps) {
  const { colors } = useTheme();

  return (
    <Text style={[{ color: colors[tone] }, styles[type], style]} {...rest} />
  );
}

const styles = StyleSheet.create({
  /** Screen and breed titles. */
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "700",
  },
  /** Section and sheet headings. */
  subtitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "700",
  },
  defaultSemiBold: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "600",
  },
  default: {
    fontSize: 16,
    lineHeight: 24,
  },
  small: {
    fontSize: 14,
    lineHeight: 20,
  },
  smallSemiBold: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
  },
});
