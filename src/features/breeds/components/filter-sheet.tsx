import type { ReactNode } from "react";
import {
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Chip } from "@/components/ui/chip";
import { ThemedText } from "@/components/ui/themed-text";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import {
  ENERGY_LABELS,
  ENERGY_LEVELS,
  NO_FILTERS,
  toggleValue,
  type BreedFilters,
} from "@/utils/breed-filters";
import {
  BREED_GROUPS,
  BREED_SIZES,
  GROUP_LABELS,
  SIZE_LABELS,
} from "@/utils/breed-traits";

const SIZE_HINTS = {
  small: "up to 10 kg",
  medium: "10–25 kg",
  large: "25–50 kg",
  giant: "over 50 kg",
} as const;

interface FilterSheetProps {
  visible: boolean;
  filters: BreedFilters;
  onChange: (filters: BreedFilters) => void;
  /** Number of breeds the current filters (and search) leave. */
  resultCount: number;
  onClose: () => void;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <ThemedText type="smallSemiBold" tone="muted" style={styles.sectionTitle}>
        {title}
      </ThemedText>
      <View style={styles.chips}>{children}</View>
    </View>
  );
}

/** Full-screen sheet for narrowing the breed list. Changes apply at once. */
export function FilterSheet({
  visible,
  filters,
  onChange,
  resultCount,
  onClose,
}: FilterSheetProps) {
  const { scheme, colors } = useTheme();
  const set = (changes: Partial<BreedFilters>) =>
    onChange({ ...filters, ...changes });

  // On Android a Modal opens in a window of its own, which can come up with
  // light status bar icons whatever the app uses: white on a white sheet.
  // Apply the app's icon colour again once the sheet is showing.
  const matchStatusBar = () => {
    if (Platform.OS === "android") {
      StatusBar.setBarStyle(
        scheme === "dark" ? "light-content" : "dark-content",
      );
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      // Android: draw the sheet edge to edge, like the rest of the app.
      statusBarTranslucent
      navigationBarTranslucent
      onShow={matchStatusBar}
      onRequestClose={onClose}
    >
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <View style={[styles.header, { borderBottomColor: colors.border }]}>
          <ThemedText type="subtitle">Filters</ThemedText>
          <TouchableOpacity
            onPress={() => onChange(NO_FILTERS)}
            accessibilityRole="button"
            hitSlop={8}
          >
            <ThemedText type="smallSemiBold" tone="accent">
              Clear all
            </ThemedText>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <Section title="Size">
            {BREED_SIZES.map((size) => (
              <Chip
                key={size}
                label={`${SIZE_LABELS[size]} (${SIZE_HINTS[size]})`}
                selected={filters.sizes.includes(size)}
                onPress={() => set({ sizes: toggleValue(filters.sizes, size) })}
              />
            ))}
          </Section>

          <Section title="Energy">
            {ENERGY_LEVELS.map((level) => (
              <Chip
                key={level}
                label={ENERGY_LABELS[level]}
                selected={filters.energy.includes(level)}
                onPress={() =>
                  set({ energy: toggleValue(filters.energy, level) })
                }
              />
            ))}
          </Section>

          <Section title="Group">
            {BREED_GROUPS.map((group) => (
              <Chip
                key={group}
                label={GROUP_LABELS[group]}
                selected={filters.groups.includes(group)}
                onPress={() =>
                  set({ groups: toggleValue(filters.groups, group) })
                }
              />
            ))}
          </Section>

          <Section title="Lifestyle">
            <Chip
              label="Good with kids"
              selected={filters.goodWithKids}
              onPress={() => set({ goodWithKids: !filters.goodWithKids })}
            />
            <Chip
              label="Good with other dogs"
              selected={filters.goodWithDogs}
              onPress={() => set({ goodWithDogs: !filters.goodWithDogs })}
            />
            <Chip
              label="Hide extinct breeds"
              selected={filters.hideExtinct}
              onPress={() => set({ hideExtinct: !filters.hideExtinct })}
            />
          </Section>

          <ThemedText type="small" tone="muted">
            Size, energy, group and lifestyle filters cover the most common
            breeds, the ones with trait data.
          </ThemedText>
        </ScrollView>

        <View style={[styles.footer, { borderTopColor: colors.border }]}>
          <TouchableOpacity
            onPress={onClose}
            accessibilityRole="button"
            style={[styles.showButton, { backgroundColor: colors.accent }]}
          >
            <ThemedText type="defaultSemiBold" tone="onAccent">
              Show {resultCount} {resultCount === 1 ? "breed" : "breeds"}
            </ThemedText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  content: {
    padding: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.sm,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.sm,
  },
  footer: {
    padding: Spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  showButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 50,
    borderRadius: Radius.md,
  },
});
