import { StyleSheet, View } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

export function AppFooter() {
  const { colors } = useTheme();

  return (
    <View style={styles.footer}>
      <IconSymbol name="pawprint.fill" size={24} color={colors.accent} />
      <ThemedText type="smallSemiBold" tone="muted" style={styles.text}>
        Doggopedia - Your Source for Dog Knowledge
      </ThemedText>
      <ThemedText type="caption" tone="muted" style={styles.text}>
        Breed descriptions and photos from Wikipedia and Wikimedia Commons.
      </ThemedText>
      <ThemedText type="caption" tone="muted" style={styles.text}>
        Created with ❤️ by Yang Liu
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    alignItems: "center",
    gap: Spacing.xs,
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.xl,
  },
  text: {
    textAlign: "center",
  },
});
