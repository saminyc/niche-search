
import { tavily } from "@tavily/core";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const apiKey = process.env.TAVILY_API_KEY;

if (!apiKey) {
  throw new Error("TAVILY_API_KEY is missing");
}

export const searchClient = tavily({
  apiKey,
});
