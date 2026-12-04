import { router } from "expo-router";

/** Opens the detail screen for a breed. */
export function navigateToBreed(name: string): void {
  router.push({ pathname: "/breed/[name]", params: { name } });
}
