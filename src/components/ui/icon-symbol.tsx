// Fallback for using MaterialIcons on Android and web.

import MaterialIcons, {
  type MaterialIconsIconName,
} from "@react-native-vector-icons/material-icons";
import type { SymbolWeight } from "expo-symbols";
import type { ColorValue, StyleProp, TextStyle } from "react-native";

/**
 * SF Symbol → Material Icon mappings. `satisfies` makes the compiler reject
 * any Material icon name that doesn't exist.
 * - Material Icons: https://icons.expo.fyi
 * - SF Symbols: https://developer.apple.com/sf-symbols/
 */
const MAPPING = {
  "arrow.counterclockwise": "refresh",
  "arrow.left.arrow.right": "compare-arrows",
  "arrow.up.right.square": "open-in-new",
  checkmark: "check",
  "chevron.left": "chevron-left",
  "chevron.right": "chevron-right",
  heart: "favorite-border",
  "heart.fill": "favorite",
  "heart.slash": "heart-broken",
  "line.3.horizontal.decrease.circle": "filter-list",
  magnifyingglass: "search",
  "pawprint.fill": "pets",
  sparkles: "auto-awesome",
  xmark: "close",
  "xmark.circle.fill": "cancel",
} satisfies Record<string, MaterialIconsIconName>;

export type IconSymbolName = keyof typeof MAPPING;

export interface IconSymbolProps {
  name: IconSymbolName;
  size?: number;
  color: ColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}

/**
 * Icon that renders native SF Symbols on iOS and Material Icons on Android and web.
 * Icon names are SF Symbol names and must be mapped in `MAPPING` above.
 */
export function IconSymbol({ name, size = 24, color, style }: IconSymbolProps) {
  // MaterialIcons doesn't accept every ColorValue (null or a platform-processed
  // number), so pass only the kinds it supports.
  const iconColor =
    color == null || typeof color === "number" ? undefined : color;

  return (
    <MaterialIcons
      color={iconColor}
      size={size}
      name={MAPPING[name]}
      style={style}
    />
  );
}
