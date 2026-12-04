import { StyleSheet, View, type ViewProps } from "react-native";

import { useTheme } from "@/hooks/use-theme";

export type CardProps = ViewProps & {
  /** Draws a coloured accent bar on the card's left edge. */
  accentColor?: string;
};

/** Rounded, elevated surface used for content blocks. */
export function Card({ style, accentColor, ...rest }: CardProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.cardBackground },
        accentColor ? [styles.accent, { borderLeftColor: accentColor }] : null,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  accent: {
    borderLeftWidth: 5,
  },
});
