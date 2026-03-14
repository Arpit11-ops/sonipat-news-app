import type {
  NewsStory,
  WordPressCategory,
  WordPressPost,
} from "../../types/wordpress";

const TAG_PATTERN = /<[^>]+>/g;

function stripHtml(input: string) {
  return input.replace(TAG_PATTERN, " ").replace(/\s+/g, " ").trim();
}

function estimateReadTime(text: string) {
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));

  return `${minutes} min read`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("hi-IN", {
    day: "numeric",
    month: "short",
  }).format(new Date(date));
}

export function mapWordPressPostToStory(
  post: WordPressPost,
  categoriesById: Map<number, WordPressCategory>,
): NewsStory {
  const summary = stripHtml(post.excerpt.rendered);
  const content = post.content.rendered;
  const primaryCategoryId = post.categories[0] ?? null;
  const primaryCategory = primaryCategoryId
    ? categoriesById.get(primaryCategoryId)?.name ?? "Top Story"
    : "Top Story";
  const image = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null;

  return {
    id: String(post.id),
    slug: post.slug,
    category: primaryCategory,
    categoryId: primaryCategoryId,
    title: stripHtml(post.title.rendered),
    summary,
    image,
    publishedAt: formatDate(post.date),
    readTime: estimateReadTime(stripHtml(content)),
    link: post.link,
    contentHtml: content,
  };
}
