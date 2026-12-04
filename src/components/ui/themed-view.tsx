import { View, type ViewProps } from "react-native";

import { useTheme } from "@/hooks/use-theme";

/** `View` filled with the theme's screen background colour. */
export function ThemedView({ style, ...rest }: ViewProps) {
  const { colors } = useTheme();

  return (
    <View style={[{ backgroundColor: colors.background }, style]} {...rest} />
  );
}
