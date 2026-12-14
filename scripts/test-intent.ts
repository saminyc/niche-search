
import { extractSearchIntent } from "../lib/ai/extract-intent";

async function main() {
  const query =
    process.argv.slice(2).join(" ") ||
    "Find me an oversized vintage black leather jacket under $150";

  console.log("Query:", query);

  console.time("Inference");

  const intent = await extractSearchIntent(query);

  console.timeEnd("Inference");

  console.log(JSON.stringify(intent, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
