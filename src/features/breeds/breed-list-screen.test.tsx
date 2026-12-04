import { fireEvent, render, screen } from "@testing-library/react-native";
import { router } from "expo-router";

import BreedListScreen from "./breed-list-screen";

jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
}));

describe("BreedListScreen", () => {
  beforeEach(() => {
    jest.mocked(router.push).mockClear();
  });

  it("shows breeds grouped by letter", () => {
    render(<BreedListScreen />);

    expect(screen.getByText("A")).toBeOnTheScreen();
    expect(screen.getByText("Affenpinscher")).toBeOnTheScreen();
  });

  it("filters breeds as the user types, ignoring accents", () => {
    render(<BreedListScreen />);

    fireEvent.changeText(screen.getByLabelText("Search dog breeds"), "espanol");

    expect(screen.getByText("Alano Español")).toBeOnTheScreen();
    expect(screen.getByText("Galgo Español")).toBeOnTheScreen();
    expect(screen.queryByText("Affenpinscher")).not.toBeOnTheScreen();
  });

  it("shows a message when nothing matches and can clear the search", () => {
    render(<BreedListScreen />);

    fireEvent.changeText(screen.getByLabelText("Search dog breeds"), "zzz");
    expect(
      screen.getByText('No dog breeds found matching "zzz"'),
    ).toBeOnTheScreen();

    fireEvent.press(screen.getByLabelText("Clear search"));
    expect(screen.getByText("Affenpinscher")).toBeOnTheScreen();
  });

  it("opens the detail screen for the selected breed", () => {
    render(<BreedListScreen />);

    fireEvent.changeText(
      screen.getByLabelText("Search dog breeds"),
      "black & tan",
    );
    fireEvent.press(screen.getByText("English Toy Terrier (Black & Tan)"));

    expect(router.push).toHaveBeenCalledWith({
      pathname: "/breed/[name]",
      params: { name: "English Toy Terrier (Black & Tan)" },
    });
  });
});
