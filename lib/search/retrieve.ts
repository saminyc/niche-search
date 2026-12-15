

import { searchClient } from "./client";
import type { SearchResult } from "./types";

const excludedDomains = [
  "amazon.com",
  "walmart.com",
  "target.com",
  "shein.com",
  "temu.com",
  "zara.com",
  "hm.com",
  "asos.com",
  "aliexpress.com",
  "ebay.com",
  "pinterest.com",
  "reddit.com",
];

export async function retrieveProducts(
  query: string
): Promise<SearchResult[]> {
  const response = await searchClient.search(query, {
    searchDepth: "basic",
    maxResults: 15,
    topic: "general",
    includeAnswer: false,
    includeRawContent: false,
    excludeDomains: excludedDomains,
  });

  return response.results.map((result) => ({
    title: result.title,
    url: result.url,
    content: result.content,
    score: result.score,
    domain: new URL(result.url).hostname,
  }));
}
