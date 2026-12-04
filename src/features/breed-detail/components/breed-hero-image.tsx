import { Image } from "expo-image";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/ui/themed-text";
import { useTheme } from "@/hooks/use-theme";

interface BreedHeroImageProps {
  imageUrl: string | null;
  isLoading: boolean;
}

export function BreedHeroImage({ imageUrl, isLoading }: BreedHeroImageProps) {
  const { colors } = useTheme();
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const hasImage = imageUrl !== null && imageUrl !== failedUrl;

  return (
    <View style={styles.container}>
      {isLoading ? (
        <View style={[styles.frame, { backgroundColor: colors.background }]}>
          <ActivityIndicator size="large" color={colors.tint} />
        </View>
      ) : hasImage ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          contentFit="cover"
          transition={300}
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : (
        <View style={[styles.frame, { backgroundColor: colors.background }]}>
          <ThemedText style={[styles.noImageText, { color: colors.muted }]}>
            Sorry! No image found for this dog breed.
          </ThemedText>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 24,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  image: {
    width: "100%",
    height: 300,
    borderRadius: 16,
  },
  frame: {
    width: "100%",
    height: 300,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  noImageText: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
    padding: 20,
  },
});
