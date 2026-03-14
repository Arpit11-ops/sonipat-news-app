export const WORDPRESS_BASE_URL = "https://sonipatnews.in/wp-json/wp/v2";

export const wordpressEndpoints = {
  posts: `${WORDPRESS_BASE_URL}/posts?per_page=10&_embed=1`,
  postBySlug: (slug: string) =>
    `${WORDPRESS_BASE_URL}/posts?slug=${encodeURIComponent(slug)}&_embed=1`,
  search: (query: string) =>
    `${WORDPRESS_BASE_URL}/posts?search=${encodeURIComponent(query)}&per_page=12&_embed=1`,
  categories: `${WORDPRESS_BASE_URL}/categories?per_page=20&orderby=count&order=desc`,
} as const;
