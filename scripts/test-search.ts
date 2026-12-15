

import { retrieveProducts } from "../lib/search/retrieve";

async function main() {
  const query =
    process.argv.slice(2).join(" ") ||
    "oversized vintage black leather jacket under $150 independent clothing brands shop online";

  console.log("Search query:", query);

  console.time("Retrieval");

  const results = await retrieveProducts(query);

  console.timeEnd("Retrieval");

  console.log(`Found ${results.length} results`);

  console.table(
    results.map((result) => ({
      title: result.title,
      domain: result.domain,
      score: result.score.toFixed(3),
    }))
  );

  console.log(JSON.stringify(results, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
