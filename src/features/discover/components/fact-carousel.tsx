import { StyleSheet, View } from "react-native";

import { Card } from "@/components/ui/card";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { useCarousel } from "@/hooks/use-carousel";
import { useTheme } from "@/hooks/use-theme";

import { CarouselArrow } from "./carousel-arrow";

export function FactCarousel({ facts }: { facts: readonly string[] }) {
  const { colors } = useTheme();
  const { index, next, prev } = useCarousel(facts.length);
  const progress = facts.length > 0 ? ((index + 1) / facts.length) * 100 : 0;

  return (
    <Card accentColor={colors.tint}>
      <View style={styles.header}>
        <IconSymbol name="pawprint.fill" size={22} color={colors.tint} />
        <ThemedText type="subtitle">Fun Dog Facts</ThemedText>
      </View>

      <View style={styles.factRow}>
        <CarouselArrow
          direction="previous"
          onPress={prev}
          color={colors.tint}
          accessibilityLabel="Previous fact"
        />
        <View style={[styles.factBox, { backgroundColor: colors.surface }]}>
          <ThemedText style={styles.factText}>{facts[index]}</ThemedText>
        </View>
        <CarouselArrow
          direction="next"
          onPress={next}
          color={colors.tint}
          accessibilityLabel="Next fact"
        />
      </View>

      <View style={styles.progressContainer}>
        <View style={[styles.progressTrack, { backgroundColor: colors.track }]}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%`, backgroundColor: colors.tint },
            ]}
          />
        </View>
        <ThemedText style={styles.counter}>
          Fact {index + 1} of {facts.length}
        </ThemedText>
      </View>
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
  factRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  factBox: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    marginHorizontal: 8,
  },
  factText: {
    textAlign: "center",
    lineHeight: 22,
    fontSize: 15,
  },
  progressContainer: {
    marginTop: 16,
    alignItems: "center",
    gap: 8,
  },
  progressTrack: {
    width: "100%",
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  counter: {
    textAlign: "center",
    fontSize: 12,
    opacity: 0.7,
  },
});
