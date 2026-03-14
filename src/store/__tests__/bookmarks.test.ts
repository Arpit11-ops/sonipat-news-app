import type { NewsStory } from "../../types/wordpress";
import { isBookmarked, toggleBookmark } from "../bookmarks";

const story: NewsStory = {
  id: "1",
  slug: "story-1",
  category: "सोनीपत",
  categoryId: 19,
  title: "Test story",
  summary: "Summary",
  image: null,
  publishedAt: "12 Mar",
  readTime: "2 min read",
  link: "https://sonipatnews.in/story-1",
  contentHtml: "<p>Body</p>",
};

describe("bookmarks helpers", () => {
  it("adds a story when it is not bookmarked", () => {
    const result = toggleBookmark([], story);

    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("1");
  });

  it("removes a story when it is already bookmarked", () => {
    const result = toggleBookmark([story], story);

    expect(result).toHaveLength(0);
  });

  it("detects bookmarked state by story id", () => {
    expect(isBookmarked([story], "1")).toBe(true);
    expect(isBookmarked([story], "2")).toBe(false);
  });
});
