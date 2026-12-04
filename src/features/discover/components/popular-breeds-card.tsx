import { StyleSheet, TouchableOpacity, View } from "react-native";

import { Card } from "@/components/ui/card";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { useTheme } from "@/hooks/use-theme";

interface PopularBreedsCardProps {
  breeds: readonly string[];
  onSelect: (name: string) => void;
}

export function PopularBreedsCard({
  breeds,
  onSelect,
}: PopularBreedsCardProps) {
  const { colors } = useTheme();

  return (
    <Card accentColor={colors.icon}>
      <View style={styles.header}>
        <IconSymbol name="heart.fill" size={20} color={colors.tint} />
        <ThemedText type="subtitle">Popular Breeds</ThemedText>
      </View>

      {breeds.map((name) => (
        <TouchableOpacity
          key={name}
          style={[styles.link, { borderBottomColor: colors.divider }]}
          onPress={() => onSelect(name)}
          accessibilityRole="button"
        >
          <ThemedText style={styles.linkText}>{name}</ThemedText>
          <View style={[styles.linkArrow, { backgroundColor: colors.tint }]}>
            <IconSymbol name="chevron.right" size={16} color={colors.onTint} />
          </View>
        </TouchableOpacity>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 8,
  },
  link: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  linkText: {
    fontSize: 16,
    fontWeight: "500",
  },
  linkArrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
});
