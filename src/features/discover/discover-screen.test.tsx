import { fireEvent, render, screen } from "@testing-library/react-native";
import { router } from "expo-router";

import { DOG_CATEGORIES, POPULAR_BREEDS, TRAINING_TIPS } from "./content";
import DiscoverScreen from "./discover-screen";

jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
}));

describe("DiscoverScreen", () => {
  beforeEach(() => {
    jest.mocked(router.push).mockClear();
  });

  it("renders every section", () => {
    render(<DiscoverScreen />);

    for (const title of [
      "Discover Dogs",
      "Fun Dog Facts",
      "Dog Categories",
      "Dog Anatomy",
      "Dog Care Tips",
      "Popular Breeds",
    ]) {
      expect(screen.getByText(title)).toBeOnTheScreen();
    }
  });

  it("cycles through dog categories in both directions", () => {
    render(<DiscoverScreen />);
    const [first, second] = DOG_CATEGORIES;
    const last = DOG_CATEGORIES[DOG_CATEGORIES.length - 1];

    expect(screen.getByText(first.name)).toBeOnTheScreen();

    fireEvent.press(screen.getByLabelText("Next category"));
    expect(screen.getByText(second.name)).toBeOnTheScreen();
    expect(screen.getByText(second.description)).toBeOnTheScreen();

    fireEvent.press(screen.getByLabelText("Previous category"));
    fireEvent.press(screen.getByLabelText("Previous category"));
    expect(screen.getByText(last.name)).toBeOnTheScreen();
  });

  it("expands a care-tips section on press", () => {
    render(<DiscoverScreen />);

    expect(screen.queryByText(`• ${TRAINING_TIPS[0]}`)).not.toBeOnTheScreen();

    fireEvent.press(screen.getByText("Basic Training Tips"));
    expect(screen.getByText(`• ${TRAINING_TIPS[0]}`)).toBeOnTheScreen();
  });

  it("opens a popular breed", () => {
    render(<DiscoverScreen />);

    fireEvent.press(screen.getByText(POPULAR_BREEDS[0]));

    expect(router.push).toHaveBeenCalledWith({
      pathname: "/breed/[name]",
      params: { name: POPULAR_BREEDS[0] },
    });
  });
});
