import { Image } from "expo-image";
import { StyleSheet, View } from "react-native";

import { Card } from "@/components/ui/card";
import { ThemedText } from "@/components/ui/themed-text";
import { useTheme } from "@/hooks/use-theme";

const anatomyImage = require("@assets/images/dog_anatomy.jpg");

export function AnatomyCard() {
  const { colors } = useTheme();

  return (
    <Card accentColor={colors.icon}>
      <View style={styles.imageContainer}>
        <Image
          source={anatomyImage}
          style={styles.image}
          contentFit="cover"
          transition={500}
          accessibilityLabel="Labelled diagram of a dog's body parts"
        />
      </View>
      <ThemedText style={[styles.title, { color: colors.accentTeal }]}>
        Dog Body Parts
      </ThemedText>
      <ThemedText style={styles.caption}>
        Understanding dog anatomy helps you better care for your pet and
        communicate with veterinarians effectively about potential health
        issues.
      </ThemedText>
    </Card>
  );
}

const styles = StyleSheet.create({
  imageContainer: {
    width: "100%",
    height: 280,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    textAlign: "center",
  },
  caption: {
    fontSize: 14,
    fontStyle: "italic",
    textAlign: "center",
    opacity: 0.8,
    lineHeight: 20,
  },
});
