export type WordPressRenderedField = {
  rendered: string;
};

export type WordPressPost = {
  id: number;
  slug: string;
  date: string;
  link: string;
  title: WordPressRenderedField;
  excerpt: WordPressRenderedField;
  content: WordPressRenderedField;
  categories: number[];
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
    }>;
  };
};

export type WordPressCategory = {
  id: number;
  name: string;
  slug: string;
  count: number;
};

export type NewsStory = {
  id: string;
  slug: string;
  category: string;
  categoryId: number | null;
  title: string;
  summary: string;
  image: string | null;
  publishedAt: string;
  readTime: string;
  link: string;
  contentHtml: string;
};
