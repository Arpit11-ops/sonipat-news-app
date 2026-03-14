import type {
  NewsStory,
  WordPressCategory,
  WordPressPost,
} from "../../types/wordpress";
import { wordpressEndpoints } from "./endpoints";
import { mapWordPressPostToStory } from "./mappers";

async function requestJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`WordPress request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function fetchCategories() {
  return requestJson<WordPressCategory[]>(wordpressEndpoints.categories);
}

export async function fetchPosts() {
  return requestJson<WordPressPost[]>(wordpressEndpoints.posts);
}

export async function fetchHomeFeed(): Promise<{
  stories: NewsStory[];
  categories: WordPressCategory[];
}> {
  const [categories, posts] = await Promise.all([fetchCategories(), fetchPosts()]);
  const categoriesById = new Map(categories.map((category) => [category.id, category]));

  return {
    stories: posts.map((post) => mapWordPressPostToStory(post, categoriesById)),
    categories,
  };
}

export async function fetchArticleBySlug(slug: string) {
  const [categories, posts] = await Promise.all([
    fetchCategories(),
    requestJson<WordPressPost[]>(wordpressEndpoints.postBySlug(slug)),
  ]);
  const categoriesById = new Map(categories.map((category) => [category.id, category]));
  const post = posts[0];

  if (!post) {
    throw new Error("Article not found");
  }

  return mapWordPressPostToStory(post, categoriesById);
}

export async function fetchSearchResults(query: string) {
  const [categories, posts] = await Promise.all([
    fetchCategories(),
    requestJson<WordPressPost[]>(wordpressEndpoints.search(query)),
  ]);
  const categoriesById = new Map(categories.map((category) => [category.id, category]));

  return posts.map((post) => mapWordPressPostToStory(post, categoriesById));
}
