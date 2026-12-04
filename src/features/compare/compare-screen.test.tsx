import AsyncStorage from "@react-native-async-storage/async-storage";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { router } from "expo-router";

import { FavoritesProvider } from "@/features/favorites/favorites-provider";
import { FAVORITES_STORAGE_KEY } from "@/features/favorites/favorites-storage";

import CompareScreen from "./compare-screen";

jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
}));

async function renderWithFavorites(favorites: string[]) {
  await AsyncStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
  return render(
    <FavoritesProvider>
      <CompareScreen />
    </FavoritesProvider>,
  );
}

describe("CompareScreen", () => {
  beforeEach(() => {
    jest.mocked(router.push).mockClear();
  });

  it("compares the first three favorites side by side", async () => {
    await renderWithFavorites(["Beagle", "Pug", "Great Dane", "Whippet"]);

    expect(await screen.findByText("Weight")).toBeOnTheScreen();
    expect(screen.getByText("9–11 kg")).toBeOnTheScreen();
    expect(
      screen.getByLabelText("Beagle energy: 4 out of 5"),
    ).toBeOnTheScreen();
    expect(
      screen.getByLabelText("Great Dane energy: 3 out of 5"),
    ).toBeOnTheScreen();
    expect(screen.queryByLabelText(/^Whippet energy/)).not.toBeOnTheScreen();
    expect(
      screen.getByRole("checkbox", { name: "Whippet", disabled: true }),
    ).toBeOnTheScreen();
  });

  it("swaps breeds in and out of the comparison", async () => {
    await renderWithFavorites(["Beagle", "Pug", "Great Dane", "Whippet"]);

    await fireEvent.press(await screen.findByRole("checkbox", { name: "Pug" }));
    await fireEvent.press(screen.getByRole("checkbox", { name: "Whippet" }));

    expect(screen.queryByLabelText(/^Pug energy/)).not.toBeOnTheScreen();
    expect(
      screen.getByLabelText("Whippet energy: 3 out of 5"),
    ).toBeOnTheScreen();
  });

  it("asks for a second breed when only one is picked", async () => {
    await renderWithFavorites(["Beagle", "Pug"]);

    await fireEvent.press(await screen.findByRole("checkbox", { name: "Pug" }));

    expect(
      screen.getByText("Pick at least two breeds to compare."),
    ).toBeOnTheScreen();
  });

  it("opens a breed from its column header", async () => {
    await renderWithFavorites(["Beagle", "Pug"]);

    await fireEvent.press(await screen.findByRole("link", { name: "Pug" }));

    expect(router.push).toHaveBeenCalledWith({
      pathname: "/breed/[name]",
      params: { name: "Pug" },
    });
  });

  it("lists favorites that have no trait data", async () => {
    await renderWithFavorites(["Beagle", "Pug", "Africanis"]);

    expect(
      await screen.findByText("No trait data yet for Africanis."),
    ).toBeOnTheScreen();
  });

  it("explains when there is nothing to compare", async () => {
    await renderWithFavorites(["Beagle"]);

    expect(await screen.findByText("Nothing to compare yet")).toBeOnTheScreen();
  });
});
