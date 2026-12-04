import { fireEvent, render, screen } from "@testing-library/react-native";
import { router } from "expo-router";

import MatchScreen from "./match-screen";
import { MATCH_QUESTIONS } from "./questions";

jest.mock("expo-router", () => ({
  router: { push: jest.fn() },
}));

const CALM_FAMILY = [
  "A flat or apartment",
  "Mostly relaxed",
  "Yes",
  "No",
  "As little as possible",
  "No, this would be my first",
  "I need a quiet dog",
];

async function answerAll(labels: string[]) {
  for (const label of labels) {
    await fireEvent.press(screen.getByRole("button", { name: label }));
  }
}

describe("MatchScreen", () => {
  it("asks one question at a time", async () => {
    await render(<MatchScreen />);

    expect(
      screen.getByText(`Question 1 of ${MATCH_QUESTIONS.length}`),
    ).toBeOnTheScreen();
    expect(screen.getByText("Where do you live?")).toBeOnTheScreen();

    await fireEvent.press(
      screen.getByRole("button", { name: "A flat or apartment" }),
    );

    expect(screen.getByText("How active are you?")).toBeOnTheScreen();
  });

  it("goes back to the previous question with the answer kept", async () => {
    await render(<MatchScreen />);

    await fireEvent.press(
      screen.getByRole("button", { name: "A flat or apartment" }),
    );
    await fireEvent.press(screen.getByRole("button", { name: "Back" }));

    expect(screen.getByText("Where do you live?")).toBeOnTheScreen();
    expect(
      screen.getByRole("button", {
        name: "A flat or apartment",
        selected: true,
      }),
    ).toBeOnTheScreen();
  });

  it("shows matching breeds after the last question", async () => {
    await render(<MatchScreen />);

    await answerAll(CALM_FAMILY);

    expect(screen.getByText("Your top matches")).toBeOnTheScreen();
    expect(screen.getAllByText(/% match$/).length).toBeGreaterThan(0);
    expect(screen.queryByText("Great Dane")).not.toBeOnTheScreen();
  });

  it("opens a matched breed", async () => {
    await render(<MatchScreen />);
    await answerAll(CALM_FAMILY);

    await fireEvent.press(screen.getAllByText(/% match$/)[0]);

    expect(router.push).toHaveBeenCalledWith(
      expect.objectContaining({ pathname: "/breed/[name]" }),
    );
  });

  it("starts over", async () => {
    await render(<MatchScreen />);
    await answerAll(CALM_FAMILY);

    await fireEvent.press(screen.getByRole("button", { name: "Start over" }));

    expect(screen.getByText("Where do you live?")).toBeOnTheScreen();
  });
});
