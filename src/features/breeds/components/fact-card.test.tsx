import { fireEvent, render, screen } from "@testing-library/react-native";

import { FactCard } from "./fact-card";

describe("FactCard", () => {
  it("shows the fact under a 'Did you know?' heading", async () => {
    await render(
      <FactCard fact="Dogs have three eyelids." onNext={jest.fn()} />,
    );

    expect(screen.getByText("Did you know?")).toBeOnTheScreen();
    expect(screen.getByText("Dogs have three eyelids.")).toBeOnTheScreen();
  });

  it("asks for the next fact", async () => {
    const onNext = jest.fn();
    await render(<FactCard fact="A fact" onNext={onNext} />);

    await fireEvent.press(screen.getByRole("button", { name: "Next fact" }));

    expect(onNext).toHaveBeenCalledTimes(1);
  });
});
