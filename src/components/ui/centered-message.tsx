import type { ReactNode } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { IconSymbol, type IconSymbolName } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export interface CenteredMessageProps {
  /** Shows a spinner above the message. */
  loading?: boolean;
  icon?: IconSymbolName;
  iconSize?: number;
  title?: string;
  message?: string;
  children?: ReactNode;
}

/** Full-area placeholder for loading, empty and no-result states. */
export function CenteredMessage({
  loading = false,
  icon,
  iconSize = 48,
  title,
  message,
  children,
}: CenteredMessageProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {loading ? (
        <ActivityIndicator size="large" color={colors.accent} />
      ) : null}
      {icon ? (
        <View
          style={[
            styles.iconCircle,
            {
              width: iconSize * 2,
              height: iconSize * 2,
              borderRadius: iconSize,
              backgroundColor: colors.accentSoft,
            },
          ]}
        >
          <IconSymbol name={icon} size={iconSize} color={colors.accent} />
        </View>
      ) : null}
      {title ? (
        <ThemedText type="subtitle" style={styles.title}>
          {title}
        </ThemedText>
      ) : null}
      {message ? (
        <ThemedText tone="muted" style={styles.message}>
          {message}
        </ThemedText>
      ) : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.xl,
  },
  iconCircle: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  title: {
    textAlign: "center",
  },
  message: {
    marginTop: Spacing.sm,
    textAlign: "center",
    maxWidth: 320,
  },
});
