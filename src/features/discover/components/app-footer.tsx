import { StyleSheet, View } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { useTheme } from "@/hooks/use-theme";

export function AppFooter() {
  const { colors } = useTheme();

  return (
    <View style={styles.footer}>
      <View style={[styles.divider, { backgroundColor: colors.border }]} />
      <IconSymbol
        name="pawprint.fill"
        size={28}
        color={colors.tint}
        style={styles.icon}
      />
      <ThemedText style={styles.text}>
        Doggopedia - Your Source for Dog Knowledge
      </ThemedText>
      <ThemedText style={styles.credit}>Created with ❤️ by Yang Liu</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: 40,
    marginBottom: 50,
    alignItems: "center",
    padding: 20,
  },
  divider: {
    height: 1,
    width: "80%",
    marginBottom: 20,
  },
  icon: {
    marginBottom: 12,
    opacity: 0.7,
  },
  text: {
    opacity: 0.7,
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
    textAlign: "center",
  },
  credit: {
    opacity: 0.5,
    fontSize: 13,
  },
});
