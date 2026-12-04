import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";

import { Card } from "@/components/ui/card";
import { ThemedText } from "@/components/ui/themed-text";
import { useCarousel } from "@/hooks/use-carousel";
import { useTheme } from "@/hooks/use-theme";

import type { DogCategory } from "../content";
import { CarouselArrow } from "./carousel-arrow";

export function CategoryCarousel({
  categories,
}: {
  categories: readonly DogCategory[];
}) {
  const { colors } = useTheme();
  const { index, next, prev } = useCarousel(categories.length);
  const category = categories[index];

  if (!category) {
    return null;
  }

  return (
    <Card style={styles.card}>
      <Image
        source={{ uri: category.image }}
        style={styles.image}
        contentFit="cover"
        transition={300}
        accessibilityLabel={category.name}
      />

      <View style={[styles.controls, { backgroundColor: colors.overlay }]}>
        <CarouselArrow
          direction="previous"
          onPress={prev}
          color={colors.onTint}
          size={22}
          accessibilityLabel="Previous category"
          style={[styles.arrow, { backgroundColor: colors.overlayButton }]}
        />
        <ThemedText style={[styles.name, { color: colors.onTint }]}>
          {category.name}
        </ThemedText>
        <CarouselArrow
          direction="next"
          onPress={next}
          color={colors.onTint}
          size={22}
          accessibilityLabel="Next category"
          style={[styles.arrow, { backgroundColor: colors.overlayButton }]}
        />
      </View>

      <View style={styles.details}>
        <ThemedText style={styles.description}>
          {category.description}
        </ThemedText>
        <ThemedText style={styles.examples}>
          <ThemedText style={styles.examplesLabel}>Examples: </ThemedText>
          {category.examples}
        </ThemedText>

        <View style={styles.dots}>
          {categories.map((item, dotIndex) => (
            <View
              key={item.id}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    dotIndex === index ? colors.tint : colors.inactiveDot,
                },
              ]}
            />
          ))}
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 0,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 180,
  },
  controls: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 10,
  },
  arrow: {
    width: 36,
    height: 36,
    padding: 0,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  name: {
    fontWeight: "bold",
    fontSize: 18,
  },
  details: {
    padding: 16,
  },
  description: {
    marginBottom: 8,
    fontSize: 15,
    lineHeight: 22,
  },
  examples: {
    fontSize: 14,
    marginBottom: 16,
  },
  examplesLabel: {
    fontWeight: "bold",
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
