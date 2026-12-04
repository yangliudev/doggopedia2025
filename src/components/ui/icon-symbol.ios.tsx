import { SymbolView } from "expo-symbols";
import type { StyleProp, ViewStyle } from "react-native";

import type { IconSymbolProps } from "./icon-symbol";

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
  weight = "regular",
}: IconSymbolProps) {
  return (
    <SymbolView
      weight={weight}
      tintColor={color}
      resizeMode="scaleAspectFit"
      name={name}
      style={[{ width: size, height: size }, style as StyleProp<ViewStyle>]}
    />
  );
}
