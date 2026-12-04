import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { BreedThumbnail } from "@/components/ui/breed-thumbnail";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { ThemedText } from "@/components/ui/themed-text";
import { ThemedView } from "@/components/ui/themed-view";
import { Radius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";
import { describeBreed } from "@/utils/breed-traits";

import { useMatchViewModel } from "./use-match-view-model";

export default function MatchScreen() {
  const { colors } = useTheme();
  const {
    question,
    questionNumber,
    questionCount,
    selectedValue,
    canGoBack,
    answer,
    goBack,
    startOver,
    results,
    openBreed,
  } = useMatchViewModel();

  if (results) {
    return (
      <ThemedView style={styles.container}>
        <FlatList
          data={results}
          keyExtractor={(match) => match.breed}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.resultsHeader}>
              <ThemedText type="title">Your top matches</ThemedText>
              <ThemedText type="small" tone="muted">
                Based on Doggopedia&apos;s approximate trait ratings. Meet the
                breed and talk to breeders or rescues before you decide.
              </ThemedText>
            </View>
          }
          ListFooterComponent={
            <TouchableOpacity
              onPress={startOver}
              accessibilityRole="button"
              style={[styles.outlineButton, { borderColor: colors.accent }]}
            >
              <IconSymbol
                name="arrow.counterclockwise"
                size={18}
                color={colors.accent}
              />
              <ThemedText type="defaultSemiBold" tone="accent">
                Start over
              </ThemedText>
            </TouchableOpacity>
          }
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [
                styles.result,
                { backgroundColor: colors.surface, borderColor: colors.border },
                pressed && styles.pressed,
              ]}
              onPress={() => openBreed(item.breed)}
              accessibilityRole="button"
            >
              <BreedThumbnail
                breed={item.breed}
                width={56}
                height={56}
                borderRadius={Radius.md}
              />
              <View style={styles.resultText}>
                <ThemedText type="defaultSemiBold" numberOfLines={2}>
                  {item.breed}
                </ThemedText>
                <ThemedText type="small" tone="muted">
                  {describeBreed(item.traits)}
                </ThemedText>
              </View>
              <View
                style={[styles.score, { backgroundColor: colors.accentSoft }]}
              >
                <ThemedText type="smallSemiBold" tone="accent">
                  {item.score}% match
                </ThemedText>
              </View>
            </Pressable>
          )}
        />
      </ThemedView>
    );
  }

  if (!question) {
    return null;
  }

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.progress}>
          {Array.from({ length: questionCount }, (_, index) => (
            <View
              key={index}
              style={[
                styles.progressStep,
                {
                  backgroundColor:
                    index < questionNumber ? colors.accent : colors.track,
                },
              ]}
            />
          ))}
        </View>
        <ThemedText type="small" tone="muted">
          Question {questionNumber} of {questionCount}
        </ThemedText>
        <ThemedText type="title" style={styles.question}>
          {question.title}
        </ThemedText>
        {questionNumber === 1 && (
          <ThemedText tone="muted" style={styles.intro}>
            Answer {questionCount} quick questions to find breeds that suit your
            home and lifestyle.
          </ThemedText>
        )}

        <View style={styles.options}>
          {question.options.map((option) => {
            const selected = option.value === selectedValue;
            return (
              <Pressable
                key={option.value}
                onPress={() => answer(option.value)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={({ pressed }) => [
                  styles.option,
                  {
                    backgroundColor: selected
                      ? colors.accentSoft
                      : colors.surface,
                    borderColor: selected ? colors.accent : colors.border,
                  },
                  pressed && styles.pressed,
                ]}
              >
                <View
                  style={[
                    styles.radio,
                    { borderColor: selected ? colors.accent : colors.icon },
                  ]}
                >
                  {selected && (
                    <View
                      style={[
                        styles.radioDot,
                        { backgroundColor: colors.accent },
                      ]}
                    />
                  )}
                </View>
                <ThemedText style={styles.optionText}>
                  {option.label}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>

        {canGoBack && (
          <TouchableOpacity
            onPress={goBack}
            accessibilityRole="button"
            style={styles.back}
            hitSlop={8}
          >
            <IconSymbol name="chevron.left" size={20} color={colors.accent} />
            <ThemedText type="defaultSemiBold" tone="accent">
              Back
            </ThemedText>
          </TouchableOpacity>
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
    padding: Spacing.xl,
  },
  progress: {
    flexDirection: "row",
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  progressStep: {
    flex: 1,
    height: 4,
    borderRadius: 2,
  },
  question: {
    marginTop: Spacing.xs,
  },
  intro: {
    marginTop: Spacing.sm,
  },
  options: {
    gap: Spacing.md,
    marginTop: Spacing.xl,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    minHeight: 56,
    paddingHorizontal: Spacing.lg,
    borderWidth: 1.5,
    borderRadius: Radius.md,
  },
  optionText: {
    flex: 1,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  pressed: {
    opacity: 0.7,
  },
  back: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 2,
    marginTop: Spacing.xl,
  },
  resultsHeader: {
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  result: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.sm,
    paddingRight: Spacing.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: Radius.lg,
    marginBottom: Spacing.sm,
  },
  resultText: {
    flex: 1,
  },
  score: {
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
  },
  outlineButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    minHeight: 48,
    borderWidth: 1.5,
    borderRadius: Radius.md,
    marginTop: Spacing.md,
  },
});
