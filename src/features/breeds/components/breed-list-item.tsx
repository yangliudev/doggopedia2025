import { memo } from "react";
import { Pressable, StyleSheet, View } from "react-native";

import { BreedThumbnail } from "@/components/ui/breed-thumbnail";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Tag } from "@/components/ui/tag";
import { ThemedText } from "@/components/ui/themed-text";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

const THUMBNAIL_SIZE = 48;

interface BreedListItemProps {
  name: string;
  /** Second line, e.g. "Medium · Hound". */
  subtitle?: string;
  extinct?: boolean;
  /** Rounds the top corners: the row starts a group. */
  isFirst?: boolean;
  /** Rounds the bottom corners and drops the divider: the row ends a group. */
  isLast?: boolean;
  onPress: (name: string) => void;
}

/** One row of the breed list. Rows in a section form one rounded group. */
export const BreedListItem = memo(function BreedListItem({
  name,
  subtitle,
  extinct = false,
  isFirst = false,
  isLast = false,
  onPress,
}: BreedListItemProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={() => onPress(name)}
      accessibilityRole="button"
      android_ripple={{ color: colors.accentSoft }}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.border },
        isFirst && styles.first,
        isLast && styles.last,
        pressed && styles.pressed,
      ]}
    >
      <BreedThumbnail
        breed={name}
        width={THUMBNAIL_SIZE}
        height={THUMBNAIL_SIZE}
        borderRadius={Radius.sm + 2}
      />
      <View
        style={[
          styles.body,
          !isLast && {
            borderBottomColor: colors.divider,
            borderBottomWidth: StyleSheet.hairlineWidth,
          },
        ]}
      >
        <View style={styles.text}>
          <ThemedText type="defaultSemiBold" numberOfLines={2}>
            {name}
          </ThemedText>
          {subtitle ? (
            <ThemedText type="small" tone="muted" numberOfLines={1}>
              {subtitle}
            </ThemedText>
          ) : null}
        </View>
        {extinct && <Tag label="Extinct" />}
        <IconSymbol name="chevron.right" size={20} color={colors.icon} />
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    paddingLeft: Spacing.md,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderRightWidth: StyleSheet.hairlineWidth,
    overflow: "hidden",
  },
  first: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopLeftRadius: Radius.lg,
    borderTopRightRadius: Radius.lg,
  },
  last: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomLeftRadius: Radius.lg,
    borderBottomRightRadius: Radius.lg,
  },
  pressed: {
    opacity: 0.7,
  },
  body: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    minHeight: 68,
    paddingRight: Spacing.md,
  },
  text: {
    flex: 1,
  },
});
