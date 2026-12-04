import { memo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { useTheme } from "@/hooks/use-theme";

interface BreedListItemProps {
  name: string;
  onPress: (name: string) => void;
}

export const BreedListItem = memo(function BreedListItem({
  name,
  onPress,
}: BreedListItemProps) {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      style={styles.item}
      onPress={() => onPress(name)}
      accessibilityRole="button"
    >
      <View style={[styles.card, { backgroundColor: colors.surface }]}>
        <ThemedText style={styles.name}>{name}</ThemedText>
        <IconSymbol name="chevron.right" size={20} color={colors.icon} />
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  item: {
    marginBottom: 8,
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  name: {
    flex: 1,
    marginRight: 8,
  },
});
