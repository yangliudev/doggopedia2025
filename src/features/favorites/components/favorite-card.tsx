import { Image } from "expo-image";
import { memo } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { Card } from "@/components/ui/card";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { useBreedSummary } from "@/hooks/use-breed-summary";
import { useTheme } from "@/hooks/use-theme";
import { toProxiedImageUrl } from "@/services/wikipedia";

const IMAGE_SIZE = { width: 300, height: 200 };

interface FavoriteCardProps {
  name: string;
  onPress: (name: string) => void;
  onRemove: (name: string) => void;
}

export const FavoriteCard = memo(function FavoriteCard({
  name,
  onPress,
  onRemove,
}: FavoriteCardProps) {
  const { colors } = useTheme();
  const summary = useBreedSummary(name);
  const isLoading = summary.status === "loading";
  const thumbnailUrl = summary.data?.thumbnailUrl;
  const description =
    summary.data?.extract || "No description available for this breed.";

  return (
    <TouchableOpacity
      style={styles.item}
      onPress={() => onPress(name)}
      activeOpacity={0.7}
    >
      <Card style={styles.card}>
        <View style={styles.imageContainer}>
          {isLoading ? (
            <View
              style={[
                styles.placeholder,
                { backgroundColor: colors.placeholder },
              ]}
            >
              <ActivityIndicator size="small" color={colors.tint} />
            </View>
          ) : thumbnailUrl ? (
            <Image
              source={{ uri: toProxiedImageUrl(thumbnailUrl, IMAGE_SIZE) }}
              style={styles.image}
              contentFit="cover"
              transition={300}
            />
          ) : (
            <View
              style={[
                styles.placeholder,
                { backgroundColor: colors.placeholder },
              ]}
            >
              <IconSymbol
                name="pawprint.fill"
                size={40}
                color={colors.icon}
                style={styles.placeholderIcon}
              />
            </View>
          )}

          <TouchableOpacity
            onPress={() => onRemove(name)}
            style={styles.removeButton}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${name} from favorites`}
            hitSlop={8}
          >
            <View
              style={[
                styles.removeButtonCircle,
                { backgroundColor: colors.danger },
              ]}
            >
              <IconSymbol name="xmark" size={16} color={colors.onTint} />
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <ThemedText type="subtitle" style={styles.title}>
            {name}
          </ThemedText>

          {isLoading ? (
            <ActivityIndicator size="small" color={colors.tint} />
          ) : (
            <ThemedText style={styles.description} numberOfLines={3}>
              {description}
            </ThemedText>
          )}

          <View style={[styles.footer, { borderTopColor: colors.divider }]}>
            <View style={styles.readMore}>
              <ThemedText style={[styles.readMoreText, { color: colors.tint }]}>
                Read More
              </ThemedText>
              <IconSymbol name="chevron.right" size={16} color={colors.tint} />
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  item: {
    marginBottom: 16,
  },
  card: {
    padding: 0,
    marginBottom: 0,
    overflow: "hidden",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 5,
  },
  imageContainer: {
    height: 180,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderIcon: {
    opacity: 0.5,
  },
  removeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 10,
  },
  removeButtonCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
    marginBottom: 16,
  },
  footer: {
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 4,
  },
  readMore: {
    flexDirection: "row",
    alignItems: "center",
  },
  readMoreText: {
    fontSize: 14,
    fontWeight: "600",
    marginRight: 4,
  },
});
