import { memo } from "react";
import { Pressable, StyleSheet, TouchableOpacity, View } from "react-native";

import { BreedThumbnail } from "@/components/ui/breed-thumbnail";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { isExtinct } from "@/utils/breed-info";
import { describeBreed, getBreedTraits } from "@/utils/breed-traits";

const IMAGE_HEIGHT = 130;

interface FavoriteCardProps {
  name: string;
  /** Card width in points; the photo fills it. */
  width: number;
  onPress: (name: string) => void;
  onRemove: (name: string) => void;
}

function subtitleFor(name: string): string | null {
  const traits = getBreedTraits(name);
  if (traits) return describeBreed(traits);
  return isExtinct(name) ? "Extinct breed" : null;
}

/** A saved breed in the favorites grid: photo, name, size and group. */
export const FavoriteCard = memo(function FavoriteCard({
  name,
  width,
  onPress,
  onRemove,
}: FavoriteCardProps) {
  const { colors } = useTheme();
  const subtitle = subtitleFor(name);

  return (
    <Pressable
      onPress={() => onPress(name)}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.card,
        {
          width,
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
        pressed && styles.pressed,
      ]}
    >
      <BreedThumbnail breed={name} width={width} height={IMAGE_HEIGHT} />

      <TouchableOpacity
        onPress={() => onRemove(name)}
        style={[styles.removeButton, { backgroundColor: colors.scrim }]}
        accessibilityRole="button"
        accessibilityLabel={`Remove ${name} from favorites`}
        hitSlop={8}
      >
        <IconSymbol name="xmark" size={16} color="#FFFFFF" />
      </TouchableOpacity>

      <View style={styles.body}>
        <ThemedText type="defaultSemiBold" numberOfLines={2}>
          {name}
        </ThemedText>
        {subtitle ? (
          <ThemedText type="small" tone="muted" numberOfLines={1}>
            {subtitle}
          </ThemedText>
        ) : null}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  pressed: {
    opacity: 0.8,
  },
  removeButton: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    padding: Spacing.md,
    gap: 2,
  },
});
