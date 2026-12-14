
import { groq } from "../lib/ai/client";


async function main() {
  const response = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",
    messages: [
      {
        role: "system",
        content:
          "You are a fashion search assistant. Extract the clothing preferences from the user's request. Be concise.",
      },
      {
        role: "user",
        content:
          "Find me an oversized vintage black leather jacket under $150.",
      },
    ],
    temperature: 0.2,
  });

  console.log(response.choices[0].message.content);
  console.log("Token usage:", response.usage);
}

main().catch(console.error);

