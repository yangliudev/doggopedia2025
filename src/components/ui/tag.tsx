import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { ThemedText } from "@/components/ui/themed-text";
import { Radius } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

interface TagProps {
  label: string;
  style?: StyleProp<ViewStyle>;
}

/** Small outlined label, e.g. "Extinct". */
export function Tag({ label, style }: TagProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.tag, { borderColor: colors.border }, style]}>
      <ThemedText type="caption" tone="muted" style={styles.label}>
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    borderWidth: 1,
    borderRadius: Radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  label: {
    fontWeight: "600",
  },
});
