import { StyleSheet, TouchableOpacity } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
}

/** Pill-shaped toggle, e.g. a filter option. */
export function Chip({
  label,
  selected,
  onPress,
  disabled = false,
}: ChipProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected, disabled }}
      accessibilityLabel={label}
      style={[
        styles.chip,
        selected
          ? { backgroundColor: colors.accent, borderColor: colors.accent }
          : { backgroundColor: colors.surface, borderColor: colors.border },
        disabled && styles.disabled,
      ]}
    >
      {selected && (
        <IconSymbol name="checkmark" size={16} color={colors.onAccent} />
      )}
      <ThemedText type="smallSemiBold" tone={selected ? "onAccent" : "text"}>
        {label}
      </ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    minHeight: 36,
    borderWidth: 1,
    borderRadius: Radius.pill,
    paddingHorizontal: 14,
  },
  disabled: {
    opacity: 0.4,
  },
});
