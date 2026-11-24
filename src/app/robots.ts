import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/**
 * Everything is open to every crawler. Search engines and AI assistants are also named explicitly,
 * so the site can be indexed, quoted and cited in Google, Bing, ChatGPT, Claude, Perplexity, Gemini,
 * Apple Intelligence, Copilot and others. Machine-readable summaries: /llms.txt and /llms-full.txt.
 */
const SEARCH_BOTS = ["Googlebot", "Googlebot-Image", "Bingbot", "Slurp", "DuckDuckBot", "YandexBot", "Applebot"];
const AI_BOTS = [
  // OpenAI (ChatGPT search, browsing, training)
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  // Anthropic (Claude)
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "anthropic-ai",
  // Perplexity
  "PerplexityBot",
  "Perplexity-User",
  // Google Gemini / AI Overviews, Apple Intelligence
  "Google-Extended",
  "Applebot-Extended",
  // Microsoft Copilot uses Bingbot; others
  "Amazonbot",
  "DuckAssistBot",
  "meta-externalagent",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: [...SEARCH_BOTS, ...AI_BOTS], allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
