import { StyleSheet, View } from "react-native";

import { Card } from "@/components/ui/card";
import { RatingMeter } from "@/components/ui/rating-meter";
import { ThemedText } from "@/components/ui/themed-text";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import {
  GROUP_LABELS,
  RATING_KEYS,
  RATING_LABELS,
  SIZE_LABELS,
  formatRange,
  getBreedSize,
  type BreedTraits,
} from "@/utils/breed-traits";

interface BreedTraitsCardProps {
  traits: BreedTraits;
}

/** Quick facts and 1–5 trait ratings for a breed. */
export function BreedTraitsCard({ traits }: BreedTraitsCardProps) {
  const { colors } = useTheme();

  const facts = [
    ["Size", SIZE_LABELS[getBreedSize(traits)]],
    ["Group", GROUP_LABELS[traits.group]],
    ["Weight", formatRange(traits.weightKg, "kg")],
    ["Height", formatRange(traits.heightCm, "cm")],
    ["Life span", formatRange(traits.lifespanYears, "years")],
  ] as const;

  return (
    <Card>
      <View style={styles.facts}>
        {facts.map(([label, value]) => (
          <View key={label} style={styles.fact}>
            <ThemedText type="caption" tone="muted">
              {label}
            </ThemedText>
            <ThemedText type="defaultSemiBold">{value}</ThemedText>
          </View>
        ))}
      </View>

      <View style={[styles.divider, { backgroundColor: colors.border }]} />

      {RATING_KEYS.map((key) => (
        <View key={key} style={styles.ratingRow}>
          <ThemedText type="small" style={styles.ratingLabel}>
            {RATING_LABELS[key]}
          </ThemedText>
          <RatingMeter label={RATING_LABELS[key]} rating={traits[key]} />
        </View>
      ))}

      <ThemedText type="caption" tone="muted" style={styles.footnote}>
        Ratings are an approximate guide. Individual dogs vary.
      </ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  facts: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: Spacing.md,
  },
  fact: {
    width: "50%",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: Spacing.lg,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.md,
  },
  ratingLabel: {
    flex: 1,
    marginRight: Spacing.md,
  },
  footnote: {
    marginTop: Spacing.xs,
  },
});
