import { mapWordPressPostToStory } from "../mappers";
import type { WordPressCategory, WordPressPost } from "../../../types/wordpress";

const categories = new Map<number, WordPressCategory>([
  [23, { id: 23, name: "तकनीकी", slug: "technology", count: 3 }],
]);

const post: WordPressPost = {
  id: 1090,
  slug: "can-women-get-pregnant-in-space-effects-on-baby",
  date: "2026-03-07T12:05:36",
  link: "https://sonipatnews.in/technology/can-women-get-pregnant-in-space-effects-on-baby/",
  title: {
    rendered: "क्या अंतरिक्ष में प्रेग्नेंट हो सकती है महिला?",
  },
  excerpt: {
    rendered: "<p>NASA और ESA इस विषय पर गंभीरता से रिसर्च कर रही हैं.</p>",
  },
  content: {
    rendered: "<p>NASA और ESA इस विषय पर गंभीरता से रिसर्च कर रही हैं.</p>",
  },
  categories: [23],
  _embedded: {
    "wp:featuredmedia": [
      {
        source_url: "https://sonipatnews.in/wp-content/uploads/2026/03/example.jpg",
      },
    ],
  },
};

describe("mapWordPressPostToStory", () => {
  it("maps a wordpress post into story UI data", () => {
    const story = mapWordPressPostToStory(post, categories);

    expect(story.id).toBe("1090");
    expect(story.slug).toBe("can-women-get-pregnant-in-space-effects-on-baby");
    expect(story.category).toBe("तकनीकी");
    expect(story.title).toBe("क्या अंतरिक्ष में प्रेग्नेंट हो सकती है महिला?");
    expect(story.summary).toContain("NASA");
    expect(story.image).toBe(
      "https://sonipatnews.in/wp-content/uploads/2026/03/example.jpg",
    );
    expect(story.link).toContain("/technology/");
    expect(story.contentHtml).toContain("<p>");
  });
});
