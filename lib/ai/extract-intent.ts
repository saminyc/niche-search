
import { z } from "zod";
import { groq } from "./client";
import {
  SearchIntentSchema,
  SearchIntent,
} from "./schema";

export async function extractSearchIntent(
  query: string
): Promise<SearchIntent> {
  const response = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",
    temperature: 0.2,

    messages: [
      {
        role: "system",
        content: `
You extract clothing search preferences.

Rules:
- Extract only preferences supported by the user query.
- Use null for unspecified scalar fields.
- Use empty arrays for unspecified lists.
- Separate clothing fit from fashion style.
- Extract budget as a number.
- Normalize currency to ISO currency codes.
- Do not invent brands, prices or preferences.
- Use keywords for additional search details.
        `,
      },
      {
        role: "user",
        content: query,
      },
    ],

    response_format: {
      type: "json_schema",
      json_schema: {
        name: "search_intent",
        strict: true,
        schema: z.toJSONSchema(SearchIntentSchema),
      },
    },
  });

  const content = response.choices[0]?.message.content;

  if (!content) {
    throw new Error("Empty response from LLM");
  }

  const parsed: unknown = JSON.parse(content);

  return SearchIntentSchema.parse(parsed);
}
