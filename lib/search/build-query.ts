

import type { SearchIntent } from "../ai/schema";

export function buildSearchQuery(
  intent: SearchIntent
): string {
  const parts = [
    intent.color,
    intent.fit,
    ...intent.styles,
    intent.material,
    intent.category,
    ...intent.keywords,
  ];

  if (intent.maxPrice !== null) {
    parts.push(
      `under ${intent.maxPrice} ${intent.currency ?? ""}`.trim()
    );
  }

  parts.push("independent clothing brands");
  parts.push("shop online");

  return parts
    .filter(Boolean)
    .join(" ");
}
