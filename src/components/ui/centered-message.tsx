import type { ReactNode } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { IconSymbol, type IconSymbolName } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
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
  iconSize = 50,
  title,
  message,
  children,
}: CenteredMessageProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {loading ? <ActivityIndicator size="large" color={colors.tint} /> : null}
      {icon ? (
        <IconSymbol
          name={icon}
          size={iconSize}
          color={colors.icon}
          style={styles.icon}
        />
      ) : null}
      {title ? <ThemedText type="subtitle">{title}</ThemedText> : null}
      {message ? (
        <ThemedText style={styles.message}>{message}</ThemedText>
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
    padding: 20,
  },
  icon: {
    marginBottom: 16,
    opacity: 0.6,
  },
  message: {
    marginTop: 12,
    textAlign: "center",
    opacity: 0.7,
    maxWidth: "80%",
  },
});
