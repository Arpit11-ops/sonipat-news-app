import { Share } from "react-native";

import type { NewsStory } from "../../../types/wordpress";

export async function shareArticle(story: Pick<NewsStory, "title" | "link">) {
  return Share.share({
    message: `${story.title}\n${story.link}`,
    title: story.title,
  });
}
