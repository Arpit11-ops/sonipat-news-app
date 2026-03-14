import { useQuery } from "@tanstack/react-query";

import { fetchArticleBySlug } from "../../../api/wordpress/client";

export function useArticle(slug: string) {
  return useQuery({
    queryKey: ["article", slug],
    queryFn: () => fetchArticleBySlug(slug),
    enabled: Boolean(slug),
  });
}
