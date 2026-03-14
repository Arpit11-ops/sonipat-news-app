import { fireEvent, render } from "@testing-library/react-native";

import { HeroStoryCard } from "../HeroStoryCard";

const story = {
  id: "lead-1",
  slug: "lead-1",
  category: "सोनीपत",
  categoryId: 19,
  title: "मार्केट में नई ट्रैफिक योजना से शहर के मुख्य चौक पर जाम में कमी",
  summary:
    "सुबह के पीक ऑवर में पुलिस और नगर परिषद ने नई रूटिंग के साथ ट्रैफिक को तीन लेन में विभाजित किया है।",
  image:
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=80",
  publishedAt: "10 मिनट पहले",
  readTime: "4 min read",
  link: "https://sonipatnews.in/lead-1",
  contentHtml: "<p>Body</p>",
} as const;

describe("HeroStoryCard", () => {
  it("renders the lead story content", () => {
    const { getByText } = render(<HeroStoryCard story={story} />);

    expect(getByText("सोनीपत")).toBeTruthy();
    expect(
      getByText("मार्केट में नई ट्रैफिक योजना से शहर के मुख्य चौक पर जाम में कमी"),
    ).toBeTruthy();
    expect(getByText("10 मिनट पहले")).toBeTruthy();
  });

  it("calls onPress when tapped", () => {
    const onPress = jest.fn();
    const { getByLabelText } = render(
      <HeroStoryCard story={story} onPress={onPress} />,
    );

    fireEvent.press(getByLabelText("Open lead story"));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
