import { StyleSheet, TouchableOpacity, View } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

interface FactCardProps {
  fact: string;
  onNext: () => void;
}

/** Compact "Did you know?" card shown above the breed list. */
export function FactCard({ fact, onNext }: FactCardProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.card, { backgroundColor: colors.accentSoft }]}>
      <View style={styles.header}>
        <IconSymbol name="pawprint.fill" size={18} color={colors.accent} />
        <ThemedText type="smallSemiBold" tone="accent" style={styles.label}>
          Did you know?
        </ThemedText>
        <TouchableOpacity
          onPress={onNext}
          accessibilityRole="button"
          accessibilityLabel="Next fact"
          hitSlop={12}
          style={styles.next}
        >
          <ThemedText type="smallSemiBold" tone="accent">
            Next
          </ThemedText>
          <IconSymbol name="chevron.right" size={18} color={colors.accent} />
        </TouchableOpacity>
      </View>
      <ThemedText style={styles.fact}>{fact}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginTop: Spacing.sm,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  label: {
    flex: 1,
  },
  next: {
    flexDirection: "row",
    alignItems: "center",
  },
  fact: {
    fontSize: 15,
    lineHeight: 22,
  },
});
