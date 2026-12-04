import { StyleSheet } from "react-native";

import { Card } from "@/components/ui/card";
import { Collapsible } from "@/components/ui/collapsible";
import { ThemedText } from "@/components/ui/themed-text";
import { useTheme } from "@/hooks/use-theme";

import type { CareTipSection } from "../content";

export function CareTipsCard({
  sections,
}: {
  sections: readonly CareTipSection[];
}) {
  const { colors } = useTheme();

  return (
    <Card accentColor={colors.icon} style={styles.card}>
      {sections.map((section) => (
        <Collapsible key={section.title} title={section.title}>
          {section.tips.map((tip) => (
            <ThemedText key={tip} style={styles.tip}>
              • {tip}
            </ThemedText>
          ))}
        </Collapsible>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 16,
  },
  tip: {
    marginBottom: 10,
    paddingLeft: 6,
    lineHeight: 20,
    fontSize: 14,
  },
});
