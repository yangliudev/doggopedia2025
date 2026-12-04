import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { router } from "expo-router";
import { Alert, type AlertButton } from "react-native";

import { fetchBreedSummary } from "@/services/wikipedia";

import { FavoritesProvider } from "./favorites-provider";
import FavoritesScreen from "./favorites-screen";
import { FAVORITES_STORAGE_KEY } from "./favorites-storage";

jest.mock("expo-router", () => ({
  router: { push: jest.fn(), navigate: jest.fn() },
}));

jest.mock("@/services/wikipedia", () => ({
  ...jest.requireActual("@/services/wikipedia"),
  fetchBreedSummary: jest.fn(),
}));

const mockFetchBreedSummary = jest.mocked(fetchBreedSummary);

function renderScreen() {
  return render(
    <FavoritesProvider>
      <FavoritesScreen />
    </FavoritesProvider>,
  );
}

describe("FavoritesScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockFetchBreedSummary.mockImplementation(async (title) => ({
      title,
      extract: `${title} intro`,
      thumbnailUrl: null,
    }));
  });

  it("shows an empty state that links back to the breed list", async () => {
    renderScreen();

    expect(await screen.findByText("No favorites yet")).toBeOnTheScreen();

    fireEvent.press(screen.getByText("Explore Dog Breeds"));
    expect(router.navigate).toHaveBeenCalledWith("/");
  });

  it("lists saved favorites with their Wikipedia intro", async () => {
    await AsyncStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(["Beagle", "Pug"]),
    );

    renderScreen();

    expect(await screen.findByText("2 breeds saved")).toBeOnTheScreen();
    expect(await screen.findByText("Beagle intro")).toBeOnTheScreen();
    expect(await screen.findByText("Pug intro")).toBeOnTheScreen();

    fireEvent.press(screen.getByText("Beagle"));
    expect(router.push).toHaveBeenCalledWith({
      pathname: "/breed/[name]",
      params: { name: "Beagle" },
    });
  });

  it("removes a favorite after confirmation", async () => {
    const alert = jest.spyOn(Alert, "alert").mockImplementation(() => {});
    await AsyncStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(["Beagle", "Pug"]),
    );

    renderScreen();
    fireEvent.press(
      await screen.findByLabelText("Remove Beagle from favorites"),
    );

    expect(alert).toHaveBeenCalledWith(
      "Remove Favorite",
      "Remove Beagle from your favorites?",
      expect.any(Array),
    );

    const buttons = alert.mock.calls[0][2] as AlertButton[];
    const confirm = buttons.find((button) => button.text === "Remove");
    await act(async () => {
      confirm?.onPress?.();
    });

    expect(await screen.findByText("1 breed saved")).toBeOnTheScreen();
    expect(screen.queryByText("Beagle")).not.toBeOnTheScreen();
    alert.mockRestore();
  });
});
