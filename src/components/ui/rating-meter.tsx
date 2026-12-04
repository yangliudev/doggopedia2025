import { StyleSheet, View } from "react-native";

import { useTheme } from "@/hooks/use-theme";
import { MAX_RATING } from "@/utils/breed-traits";

interface RatingMeterProps {
  /** What is rated, read out by screen readers, e.g. "Energy". */
  label: string;
  rating: number;
  /** Narrower segments for tight spaces such as the compare table. */
  compact?: boolean;
}

/** A 1–5 rating drawn as a row of filled and empty segments. */
export function RatingMeter({
  label,
  rating,
  compact = false,
}: RatingMeterProps) {
  const { colors } = useTheme();

  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${rating} out of ${MAX_RATING}`}
      style={[styles.meter, compact && styles.compactMeter]}
    >
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <View
          key={index}
          style={[
            styles.segment,
            compact && styles.compactSegment,
            {
              backgroundColor: index < rating ? colors.accent : colors.track,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  meter: {
    flexDirection: "row",
    gap: 4,
  },
  compactMeter: {
    gap: 2,
  },
  segment: {
    width: 22,
    height: 8,
    borderRadius: 4,
  },
  compactSegment: {
    width: 10,
    height: 6,
    borderRadius: 3,
  },
});
