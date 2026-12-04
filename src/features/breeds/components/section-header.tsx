import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/ui/themed-text";
import { useTheme } from "@/hooks/use-theme";

export function SectionHeader({ title }: { title: string }) {
  const { colors } = useTheme();

  return (
    // Opaque wrapper so list rows don't show through the sticky header.
    <View style={[styles.wrapper, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <ThemedText type="subtitle" accessibilityRole="header">
          {title}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 8,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
});
