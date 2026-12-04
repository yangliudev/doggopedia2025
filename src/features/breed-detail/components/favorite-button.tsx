import { useState } from "react";
import { Animated, StyleSheet, TouchableOpacity } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { useTheme } from "@/hooks/use-theme";

interface FavoriteButtonProps {
  isFavorite: boolean;
  onPress: () => void;
}

/** Heart toggle with a short "pop" animation on press. */
export function FavoriteButton({ isFavorite, onPress }: FavoriteButtonProps) {
  const { colors } = useTheme();
  const [scale] = useState(() => new Animated.Value(1));

  const handlePress = () => {
    scale.setValue(1);
    Animated.sequence(
      [1.5, 0.8, 1.2, 1].map((toValue, step) =>
        Animated.timing(scale, {
          toValue,
          duration: step === 0 || step === 3 ? 150 : 100,
          useNativeDriver: true,
        }),
      ),
    ).start();
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      style={styles.button}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={
        isFavorite ? "Remove from favorites" : "Add to favorites"
      }
      accessibilityState={{ selected: isFavorite }}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <IconSymbol
          name={isFavorite ? "heart.fill" : "heart"}
          size={32}
          color={isFavorite ? colors.favorite : colors.icon}
        />
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
});
