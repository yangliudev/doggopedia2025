import { Image } from "expo-image";
import { useState } from "react";
import {
  PixelRatio,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { IconSymbol } from "@/components/ui/icon-symbol";
import { useTheme } from "@/hooks/use-theme";
import { wikimediaImageSource } from "@/services/wikipedia";
import { getBreedImageUrl } from "@/utils/breed-images";

interface BreedThumbnailProps {
  breed: string;
  width: number;
  height: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

/** The breed's photo, or a paw placeholder when it has none or fails to load. */
export function BreedThumbnail({
  breed,
  width,
  height,
  borderRadius = 0,
  style,
}: BreedThumbnailProps) {
  const { colors } = useTheme();
  // Enough pixels for the screen density, capped at 3x.
  const scale = Math.min(PixelRatio.get(), 3);
  const url = getBreedImageUrl(breed, Math.max(width, height) * scale);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const frame = [
    styles.frame,
    { width, height, borderRadius, backgroundColor: colors.placeholder },
    style,
  ];

  if (!url || url === failedUrl) {
    return (
      <View style={frame}>
        <IconSymbol
          name="pawprint.fill"
          size={Math.min(width, height) * 0.4}
          color={colors.icon}
          style={styles.placeholderIcon}
        />
      </View>
    );
  }

  return (
    <View style={frame}>
      <Image
        source={wikimediaImageSource(url)}
        recyclingKey={breed}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={200}
        accessibilityIgnoresInvertColors
        onError={() => setFailedUrl(url)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderIcon: {
    opacity: 0.5,
  },
});
