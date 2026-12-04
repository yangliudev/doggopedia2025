import { StyleSheet } from "react-native";

import { ThemedText } from "@/components/ui/themed-text";

export function SectionTitle({ children }: { children: string }) {
  return (
    <ThemedText type="subtitle" style={styles.title} accessibilityRole="header">
      {children}
    </ThemedText>
  );
}

const styles = StyleSheet.create({
  title: {
    marginTop: 8,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
});
