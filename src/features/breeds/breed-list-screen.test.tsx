import { fireEvent, render, screen } from "@testing-library/react-native";
import { router } from "expo-router";

import BreedListScreen from "./breed-list-screen";
import { DOG_FACTS } from "./dog-facts";

jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
}));

function shownFactIndex() {
  return DOG_FACTS.findIndex((fact) => screen.queryByText(fact) !== null);
}

describe("BreedListScreen", () => {
  beforeEach(() => {
    jest.mocked(router.push).mockClear();
  });

  it("shows a fact of the day and moves to the next one", async () => {
    await render(<BreedListScreen />);

    const today = shownFactIndex();
    expect(today).toBeGreaterThanOrEqual(0);

    await fireEvent.press(screen.getByRole("button", { name: "Next fact" }));
    expect(shownFactIndex()).toBe((today + 1) % DOG_FACTS.length);
  });

  it("hides the fact while searching", async () => {
    await render(<BreedListScreen />);

    await fireEvent.changeText(
      screen.getByLabelText("Search dog breeds"),
      "beagle",
    );

    expect(screen.queryByText("Did you know?")).not.toBeOnTheScreen();
  });

  it("labels extinct breeds", async () => {
    await render(<BreedListScreen />);

    await fireEvent.changeText(
      screen.getByLabelText("Search dog breeds"),
      "turnspit",
    );

    expect(screen.getByText("Turnspit dog")).toBeOnTheScreen();
    expect(screen.getByText("Extinct")).toBeOnTheScreen();
  });

  it("shows each breed's size and group when known", async () => {
    await render(<BreedListScreen />);

    await fireEvent.changeText(
      screen.getByLabelText("Search dog breeds"),
      "beagle",
    );

    expect(screen.getByText("Small · Hound")).toBeOnTheScreen();
  });

  it("narrows the list with filters and can clear them", async () => {
    await render(<BreedListScreen />);

    await fireEvent.press(screen.getByRole("button", { name: "Filters" }));
    await fireEvent.press(
      screen.getByRole("checkbox", { name: "Giant (over 50 kg)" }),
    );
    await fireEvent.press(
      screen.getByRole("checkbox", { name: "Good with kids" }),
    );
    expect(
      screen.getByRole("checkbox", { name: "Good with kids", checked: true }),
    ).toBeOnTheScreen();
    await fireEvent.press(
      screen.getByRole("button", { name: /^Show \d+ breeds$/ }),
    );

    expect(screen.getByText("English Mastiff")).toBeOnTheScreen();
    expect(screen.queryByText("Affenpinscher")).not.toBeOnTheScreen();
    expect(screen.queryByText("Did you know?")).not.toBeOnTheScreen();
    expect(
      screen.getByRole("button", { name: "Filters, 2 in use" }),
    ).toBeOnTheScreen();
    expect(screen.getByText(/breeds match your filters/)).toBeOnTheScreen();

    await fireEvent.press(
      screen.getByRole("button", { name: "Clear filters" }),
    );

    expect(screen.getByText("Affenpinscher")).toBeOnTheScreen();
    expect(screen.getByRole("button", { name: "Filters" })).toBeOnTheScreen();
  });

  it("explains when search and filters leave no breeds", async () => {
    await render(<BreedListScreen />);

    await fireEvent.press(screen.getByRole("button", { name: "Filters" }));
    await fireEvent.press(
      screen.getByRole("checkbox", { name: "Giant (over 50 kg)" }),
    );
    await fireEvent.press(screen.getByRole("checkbox", { name: "Toy" }));
    await fireEvent.press(
      screen.getByRole("button", { name: "Show 0 breeds" }),
    );

    expect(
      screen.getByText("No dog breeds match your filters"),
    ).toBeOnTheScreen();
  });

  it("shows breeds grouped by letter", async () => {
    await render(<BreedListScreen />);

    expect(screen.getByText("A")).toBeOnTheScreen();
    expect(screen.getByText("Affenpinscher")).toBeOnTheScreen();
  });

  it("filters breeds as the user types, ignoring accents", async () => {
    await render(<BreedListScreen />);

    await fireEvent.changeText(
      screen.getByLabelText("Search dog breeds"),
      "espanol",
    );

    expect(screen.getByText("Alano Español")).toBeOnTheScreen();
    expect(screen.getByText("Galgo Español")).toBeOnTheScreen();
    expect(screen.queryByText("Affenpinscher")).not.toBeOnTheScreen();
  });

  it("shows a message when nothing matches and can clear the search", async () => {
    await render(<BreedListScreen />);

    await fireEvent.changeText(
      screen.getByLabelText("Search dog breeds"),
      "zzz",
    );
    expect(
      screen.getByText('No dog breeds found matching "zzz"'),
    ).toBeOnTheScreen();

    await fireEvent.press(screen.getByLabelText("Clear search"));
    expect(screen.getByText("Affenpinscher")).toBeOnTheScreen();
  });

  it("opens the detail screen for the selected breed", async () => {
    await render(<BreedListScreen />);

    await fireEvent.changeText(
      screen.getByLabelText("Search dog breeds"),
      "black & tan",
    );
    await fireEvent.press(
      screen.getByText("English Toy Terrier (Black & Tan)"),
    );

    expect(router.push).toHaveBeenCalledWith({
      pathname: "/breed/[name]",
      params: { name: "English Toy Terrier (Black & Tan)" },
    });
  });
});
