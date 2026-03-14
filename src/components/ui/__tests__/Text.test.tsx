import { render } from "@testing-library/react-native";

import { AppText } from "../Text";

describe("AppText", () => {
  it("renders headline and body variants", () => {
    const { getByText, rerender } = render(
      <AppText variant="headline">Top Story</AppText>,
    );

    expect(getByText("Top Story")).toBeTruthy();

    rerender(<AppText variant="body">Body Copy</AppText>);

    expect(getByText("Body Copy")).toBeTruthy();
  });

  it("applies readable default colors", () => {
    const { getByText } = render(<AppText variant="body">Readable</AppText>);

    expect(getByText("Readable")).toHaveStyle({
      color: "#17120d",
    });
  });
});
