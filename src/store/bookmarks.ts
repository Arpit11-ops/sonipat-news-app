import type { NewsStory } from "../types/wordpress";

export function toggleBookmark(
  bookmarks: NewsStory[],
  story: NewsStory,
): NewsStory[] {
  const exists = bookmarks.some((item) => item.id === story.id);

  if (exists) {
    return bookmarks.filter((item) => item.id !== story.id);
  }

  return [story, ...bookmarks];
}

export function isBookmarked(bookmarks: NewsStory[], storyId: string) {
  return bookmarks.some((item) => item.id === storyId);
}
