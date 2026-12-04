import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  act,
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
import { fetchBreedSummary, type BreedSummary } from "@/services/wikipedia";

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
    let resolveSummary!: (summary: BreedSummary) => void;
    mockFetchBreedSummary.mockReturnValueOnce(
      new Promise((resolve) => {
        resolveSummary = resolve;
      }),
    );

    await renderScreen();

    expect(
      screen.getByText("Fetching information about Beagle..."),
    ).toBeOnTheScreen();

    await act(async () =>
      resolveSummary({
        title: "Beagle",
        extract: "The beagle is a breed of small scent hound.",
        thumbnailUrl: null,
      }),
    );

    expect(
      await screen.findByText("The beagle is a breed of small scent hound."),
    ).toBeOnTheScreen();
    expect(screen.getByText("Beagle")).toBeOnTheScreen();
    expect(screen.getByText("No photo available")).toBeOnTheScreen();
  });

  it("shows each paragraph of the intro separately", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Beagle",
      extract: "First paragraph.\nSecond paragraph.\n",
      thumbnailUrl: null,
    });

    await renderScreen();

    expect(await screen.findByText("First paragraph.")).toBeOnTheScreen();
    expect(screen.getByText("Second paragraph.")).toBeOnTheScreen();
  });

  it("shows a fallback when Wikipedia has no intro", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Beagle",
      extract: "",
      thumbnailUrl: null,
    });

    await renderScreen();

    expect(await screen.findByText(NO_INFORMATION_MESSAGE)).toBeOnTheScreen();
  });

  it("shows an error message when loading fails", async () => {
    const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
    mockFetchBreedSummary.mockRejectedValueOnce(new Error("offline"));

    await renderScreen();

    expect(await screen.findByText(LOAD_ERROR_MESSAGE)).toBeOnTheScreen();
    warn.mockRestore();
  });

  it("adds the breed to favorites with haptic feedback", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Beagle",
      extract: "Intro",
      thumbnailUrl: null,
    });

    await renderScreen();
    await fireEvent.press(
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

    await renderScreen();
    await fireEvent.press(
      await screen.findByText("Read full article on Wikipedia"),
    );

    expect(WebBrowser.openBrowserAsync).toHaveBeenCalledWith(
      "https://en.wikipedia.org/wiki/Beagle",
    );
  });

  it("loads and links the breed's article when its name is ambiguous", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Boxer (dog breed)",
      extract: "The Boxer is a medium to large, short-haired dog breed.",
      thumbnailUrl: null,
    });

    await renderScreen("Boxer");
    await fireEvent.press(
      await screen.findByText("Read full article on Wikipedia"),
    );

    expect(mockFetchBreedSummary).toHaveBeenCalledWith("Boxer (dog breed)");
    expect(WebBrowser.openBrowserAsync).toHaveBeenCalledWith(
      "https://en.wikipedia.org/wiki/Boxer_(dog_breed)",
    );
  });

  it("shows the breed's quick facts and trait ratings", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Beagle",
      extract: "Intro",
      thumbnailUrl: null,
    });

    await renderScreen();

    expect(await screen.findByText("Hound")).toBeOnTheScreen();
    expect(screen.getByText("Small")).toBeOnTheScreen();
    expect(screen.getByText("9–11 kg")).toBeOnTheScreen();
    expect(screen.getByText("12–15 years")).toBeOnTheScreen();
    expect(screen.getByLabelText("Energy: 4 out of 5")).toBeOnTheScreen();
    expect(
      screen.getByLabelText("Good with kids: 5 out of 5"),
    ).toBeOnTheScreen();
  });

  it("labels an extinct breed", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Turnspit dog",
      extract: "Intro",
      thumbnailUrl: null,
    });

    await renderScreen("Turnspit dog");

    expect(await screen.findByText("Extinct breed")).toBeOnTheScreen();
    // No trait data for extinct breeds.
    expect(screen.queryByText("Life span")).not.toBeOnTheScreen();
  });

  it("doesn't label a living breed as extinct", async () => {
    mockFetchBreedSummary.mockResolvedValueOnce({
      title: "Beagle",
      extract: "Intro",
      thumbnailUrl: null,
    });

    await renderScreen();

    expect(await screen.findByText("Intro")).toBeOnTheScreen();
    expect(screen.queryByText("Extinct breed")).not.toBeOnTheScreen();
  });
});
