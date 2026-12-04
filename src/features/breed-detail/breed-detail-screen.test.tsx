import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams } from "expo-router";
import * as WebBrowser from "expo-web-browser";

import { FavoritesProvider } from "@/features/favorites/favorites-provider";
import { FAVORITES_STORAGE_KEY } from "@/features/favorites/favorites-storage";
import { fetchBreedSummary } from "@/services/wikipedia";

import BreedDetailScreen from "./breed-detail-screen";
import {
  LOAD_ERROR_MESSAGE,
  NO_INFORMATION_MESSAGE,
} from "./use-breed-detail-view-model";

jest.mock("expo-router", () => ({
  useLocalSearchParams: jest.fn(),
}));

jest.mock("@/services/wikipedia", () => ({
  ...jest.requireActual("@/services/wikipedia"),
  fetchBreedSummary: jest.fn(),
}));

const mockFetchBreedSummary = jest.mocked(fetchBreedSummary);

function renderScreen(name = "Beagle") {
  jest.mocked(useLocalSearchParams).mockReturnValue({ name });
  return render(
    <FavoritesProvider>
      <BreedDetailScreen />
    </FavoritesProvider>,
  );
}

describe("BreedDetailScreen", () => {
  beforeEach(() => {
    mockFetchBreedSummary.mockReset();
    jest.clearAllMocks();
  });

  it("shows a loading message, then the breed description", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Beagle",
      extract: "The beagle is a breed of small scent hound.",
      thumbnailUrl: null,
    });

    renderScreen();

    expect(
      screen.getByText("Fetching information about Beagle..."),
    ).toBeOnTheScreen();
    expect(
      await screen.findByText("The beagle is a breed of small scent hound."),
    ).toBeOnTheScreen();
    expect(screen.getByText("Beagle")).toBeOnTheScreen();
    expect(
      screen.getByText("Sorry! No image found for this dog breed."),
    ).toBeOnTheScreen();
  });

  it("shows a fallback when Wikipedia has no intro", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Beagle",
      extract: "",
      thumbnailUrl: null,
    });

    renderScreen();

    expect(await screen.findByText(NO_INFORMATION_MESSAGE)).toBeOnTheScreen();
  });

  it("shows an error message when loading fails", async () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    mockFetchBreedSummary.mockRejectedValueOnce(new Error("offline"));

    renderScreen();

    expect(await screen.findByText(LOAD_ERROR_MESSAGE)).toBeOnTheScreen();
    warn.mockRestore();
  });

  it("adds the breed to favorites with haptic feedback", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Beagle",
      extract: "Intro",
      thumbnailUrl: null,
    });

    renderScreen();
    fireEvent.press(
      await screen.findByRole("button", { name: "Add to favorites" }),
    );

    expect(
      await screen.findByRole("button", { name: "Remove from favorites" }),
    ).toBeOnTheScreen();
    await waitFor(async () =>
      expect(await AsyncStorage.getItem(FAVORITES_STORAGE_KEY)).toBe(
        JSON.stringify(["Beagle"]),
      ),
    );
    expect(Haptics.notificationAsync).toHaveBeenCalled();
  });

  it("opens the full Wikipedia article", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Beagle",
      extract: "Intro",
      thumbnailUrl: null,
    });

    renderScreen();
    fireEvent.press(await screen.findByText("Read full article on Wikipedia"));

    expect(WebBrowser.openBrowserAsync).toHaveBeenCalledWith(
      "https://en.wikipedia.org/wiki/Beagle",
    );
  });
});
