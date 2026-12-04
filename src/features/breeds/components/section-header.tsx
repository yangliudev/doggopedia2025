import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/ui/themed-text";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

/** Sticky letter heading above each group of breeds. */
export function SectionHeader({ title }: { title: string }) {
  const { colors } = useTheme();

  return (
    // Opaque, so rows scrolling underneath the sticky header don't show through.
    <View style={[styles.header, { backgroundColor: colors.background }]}>
      <ThemedText type="smallSemiBold" tone="accent" accessibilityRole="header">
        {title}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
});
