import { Image } from "expo-image";
import { useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { useTheme } from "@/hooks/use-theme";
import { wikimediaImageSource } from "@/services/wikipedia";

export const NO_PHOTO_MESSAGE = "No photo available";

interface BreedHeroImageProps {
  imageUrl: string | null;
  isLoading: boolean;
}

/** Full-width photo at the top of the breed page. */
export function BreedHeroImage({ imageUrl, isLoading }: BreedHeroImageProps) {
  const { colors } = useTheme();
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const hasImage = imageUrl !== null && imageUrl !== failedUrl;

  return (
    <View style={[styles.frame, { backgroundColor: colors.placeholder }]}>
      {isLoading ? (
        <ActivityIndicator size="large" color={colors.accent} />
      ) : hasImage ? (
        <Image
          source={wikimediaImageSource(imageUrl)}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          transition={300}
          accessibilityIgnoresInvertColors
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : (
        <>
          <IconSymbol
            name="pawprint.fill"
            size={48}
            color={colors.icon}
            style={styles.icon}
          />
          <ThemedText type="small" tone="muted">
            {NO_PHOTO_MESSAGE}
          </ThemedText>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: "100%",
    height: 280,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  icon: {
    opacity: 0.5,
    marginBottom: 8,
  },
});
