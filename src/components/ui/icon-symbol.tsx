// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import type { SymbolWeight } from "expo-symbols";
import type { ComponentProps } from "react";
import type { OpaqueColorValue, StyleProp, TextStyle } from "react-native";

type MaterialIconName = ComponentProps<typeof MaterialIcons>["name"];

/**
 * SF Symbol → Material Icon mappings. `satisfies` makes the compiler reject
 * any Material icon name that doesn't exist.
 * - Material Icons: https://icons.expo.fyi
 * - SF Symbols: https://developer.apple.com/sf-symbols/
 */
const MAPPING = {
  "arrow.up.right.square": "open-in-new",
  "chevron.left": "chevron-left",
  "chevron.right": "chevron-right",
  heart: "favorite-border",
  "heart.fill": "favorite",
  "heart.slash": "heart-broken",
  magnifyingglass: "search",
  "pawprint.fill": "pets",
  xmark: "close",
  "xmark.circle.fill": "cancel",
} satisfies Record<string, MaterialIconName>;

export type IconSymbolName = keyof typeof MAPPING;

export interface IconSymbolProps {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}

/**
 * Icon that renders native SF Symbols on iOS and Material Icons on Android and web.
 * Icon names are SF Symbol names and must be mapped in `MAPPING` above.
 */
export function IconSymbol({ name, size = 24, color, style }: IconSymbolProps) {
  return (
    <MaterialIcons
      color={color}
      size={size}
      name={MAPPING[name]}
      style={style}
    />
  );
}
