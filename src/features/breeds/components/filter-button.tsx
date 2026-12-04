import { StyleSheet, TouchableOpacity, View } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { Radius } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

interface FilterButtonProps {
  activeCount: number;
  onPress: () => void;
}

/** Opens the filter sheet. A badge shows how many filters are in use. */
export function FilterButton({ activeCount, onPress }: FilterButtonProps) {
  const { colors } = useTheme();
  const isActive = activeCount > 0;

  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={
        isActive ? `Filters, ${activeCount} in use` : "Filters"
      }
      hitSlop={8}
      style={[
        styles.button,
        isActive
          ? { backgroundColor: colors.accentSoft, borderColor: colors.accent }
          : { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      <IconSymbol
        name="line.3.horizontal.decrease.circle"
        size={22}
        color={isActive ? colors.accent : colors.icon}
      />
      {isActive && (
        <View style={[styles.badge, { backgroundColor: colors.accent }]}>
          <ThemedText type="caption" tone="onAccent" style={styles.badgeText}>
            {activeCount}
          </ThemedText>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: Radius.pill,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "700",
  },
});
