import { fireEvent, render, screen } from "@testing-library/react-native";

import { FavoriteButton } from "./favorite-button";

describe("FavoriteButton", () => {
  it("offers to add a breed that is not a favorite", () => {
    const onPress = jest.fn();
    render(<FavoriteButton isFavorite={false} onPress={onPress} />);

    const button = screen.getByRole("button", { name: "Add to favorites" });
    expect(button).not.toBeSelected();

    fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("offers to remove a breed that is a favorite", () => {
    render(<FavoriteButton isFavorite onPress={jest.fn()} />);

    expect(
      screen.getByRole("button", { name: "Remove from favorites" }),
    ).toBeSelected();
  });
});
