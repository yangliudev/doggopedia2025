import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import { BreedThumbnail } from "@/components/ui/breed-thumbnail";
import { CenteredMessage } from "@/components/ui/centered-message";
import { Chip } from "@/components/ui/chip";
import { RatingMeter } from "@/components/ui/rating-meter";
import { ThemedText } from "@/components/ui/themed-text";
import { ThemedView } from "@/components/ui/themed-view";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import {
  GROUP_LABELS,
  RATING_KEYS,
  RATING_LABELS,
  SIZE_LABELS,
  formatRange,
  getBreedSize,
  getBreedTraits,
  type BreedTraits,
} from "@/utils/breed-traits";

import { MAX_COMPARED, useCompareViewModel } from "./use-compare-view-model";

const FACT_ROWS: [label: string, format: (traits: BreedTraits) => string][] = [
  ["Size", (traits) => SIZE_LABELS[getBreedSize(traits)]],
  ["Group", (traits) => GROUP_LABELS[traits.group]],
  ["Weight", (traits) => formatRange(traits.weightKg, "kg")],
  ["Height", (traits) => formatRange(traits.heightCm, "cm")],
  ["Life span", (traits) => formatRange(traits.lifespanYears, "years")],
];

export default function CompareScreen() {
  const { colors } = useTheme();
  const {
    isLoading,
    comparable,
    withoutTraits,
    selection,
    canSelectMore,
    toggleBreed,
    openBreed,
  } = useCompareViewModel();

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <CenteredMessage loading message="Loading your favorites..." />
      </ThemedView>
    );
  }

  if (comparable.length < 2) {
    return (
      <ThemedView style={styles.container}>
        <CenteredMessage
          icon="arrow.left.arrow.right"
          title="Nothing to compare yet"
          message="Save at least two breeds with trait data to compare them side by side."
        />
      </ThemedView>
    );
  }

  const columns = selection.flatMap((breed) => {
    const traits = getBreedTraits(breed);
    return traits ? [{ breed, traits }] : [];
  });
  const rowStyle = [styles.row, { borderBottomColor: colors.divider }];

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="small" tone="muted" style={styles.hint}>
          Choose up to {MAX_COMPARED} of your favorites
        </ThemedText>
        <View style={styles.chips}>
          {comparable.map((breed) => {
            const selected = selection.includes(breed);
            return (
              <Chip
                key={breed}
                label={breed}
                selected={selected}
                disabled={!selected && !canSelectMore}
                onPress={() => toggleBreed(breed)}
              />
            );
          })}
        </View>

        {columns.length < 2 ? (
          <ThemedText tone="muted" style={styles.pickMore}>
            Pick at least two breeds to compare.
          </ThemedText>
        ) : (
          <View
            style={[
              styles.table,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={rowStyle}>
              <View style={styles.labelCell} />
              {columns.map(({ breed }) => (
                <TouchableOpacity
                  key={breed}
                  style={styles.cell}
                  onPress={() => openBreed(breed)}
                  accessibilityRole="link"
                >
                  <BreedThumbnail
                    breed={breed}
                    width={44}
                    height={44}
                    borderRadius={22}
                    style={styles.thumbnail}
                  />
                  <ThemedText type="smallSemiBold" tone="accent">
                    {breed}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </View>

            {FACT_ROWS.map(([label, format]) => (
              <View key={label} style={rowStyle}>
                <ThemedText type="small" tone="muted" style={styles.labelCell}>
                  {label}
                </ThemedText>
                {columns.map(({ breed, traits }) => (
                  <ThemedText
                    key={breed}
                    type="smallSemiBold"
                    style={styles.cell}
                  >
                    {format(traits)}
                  </ThemedText>
                ))}
              </View>
            ))}

            {RATING_KEYS.map((key) => (
              <View key={key} style={rowStyle}>
                <ThemedText type="small" tone="muted" style={styles.labelCell}>
                  {RATING_LABELS[key]}
                </ThemedText>
                {columns.map(({ breed, traits }) => (
                  <View key={breed} style={styles.cell}>
                    <RatingMeter
                      label={`${breed} ${RATING_LABELS[key].toLowerCase()}`}
                      rating={traits[key]}
                      compact
                    />
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}

        {withoutTraits.length > 0 && (
          <ThemedText type="small" tone="muted" style={styles.note}>
            No trait data yet for {withoutTraits.join(", ")}.
          </ThemedText>
        )}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
  },
  hint: {
    marginBottom: Spacing.sm,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  pickMore: {
    textAlign: "center",
  },
  table: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.lg,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  labelCell: {
    width: 96,
    paddingRight: 6,
  },
  cell: {
    flex: 1,
    paddingHorizontal: Spacing.xs,
  },
  thumbnail: {
    marginBottom: Spacing.xs,
  },
  note: {
    marginTop: Spacing.lg,
  },
});
