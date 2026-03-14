import { useQuery } from "@tanstack/react-query";

import { fetchSearchResults } from "../../../api/wordpress/client";

export function useSearch(query: string) {
  return useQuery({
    queryKey: ["search", query],
    queryFn: () => fetchSearchResults(query),
    enabled: query.trim().length > 1,
  });
}
