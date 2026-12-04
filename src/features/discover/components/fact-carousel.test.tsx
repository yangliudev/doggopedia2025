import { fireEvent, render, screen } from "@testing-library/react-native";

import { FactCarousel } from "./fact-carousel";

const FACTS = ["First fact", "Second fact", "Third fact"];

describe("FactCarousel", () => {
  it("shows the first fact and its position", () => {
    render(<FactCarousel facts={FACTS} />);

    expect(screen.getByText("First fact")).toBeOnTheScreen();
    expect(screen.getByText("Fact 1 of 3")).toBeOnTheScreen();
  });

  it("moves to the next fact", () => {
    render(<FactCarousel facts={FACTS} />);

    fireEvent.press(screen.getByLabelText("Next fact"));

    expect(screen.getByText("Second fact")).toBeOnTheScreen();
    expect(screen.getByText("Fact 2 of 3")).toBeOnTheScreen();
  });

  it("wraps around to the last fact when going back from the first", () => {
    render(<FactCarousel facts={FACTS} />);

    fireEvent.press(screen.getByLabelText("Previous fact"));

    expect(screen.getByText("Third fact")).toBeOnTheScreen();
    expect(screen.getByText("Fact 3 of 3")).toBeOnTheScreen();
  });
});
