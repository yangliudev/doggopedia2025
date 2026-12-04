import {
  StyleSheet,
  TouchableOpacity,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";

interface CarouselArrowProps {
  direction: "previous" | "next";
  onPress: () => void;
  color: string;
  size?: number;
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
}

export function CarouselArrow({
  direction,
  onPress,
  color,
  size = 24,
  accessibilityLabel,
  style,
}: CarouselArrowProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.button, style]}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
    >
      <IconSymbol
        name={direction === "previous" ? "chevron.left" : "chevron.right"}
        size={size}
        color={color}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 8,
  },
});
