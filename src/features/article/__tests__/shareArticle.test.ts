import { Share } from "react-native";

import { shareArticle } from "../utils/shareArticle";

describe("shareArticle", () => {
  it("builds a native share payload from title and url", async () => {
    const spy = jest.spyOn(Share, "share").mockResolvedValue({
      action: "sharedAction",
      activityType: undefined,
    });

    await shareArticle({
      title: "नई ट्रैफिक योजना",
      link: "https://sonipatnews.in/story",
    });

    expect(spy).toHaveBeenCalledWith({
      message: "नई ट्रैफिक योजना\nhttps://sonipatnews.in/story",
      title: "नई ट्रैफिक योजना",
    });
  });
});
