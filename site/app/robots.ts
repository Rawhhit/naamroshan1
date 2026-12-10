import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Open to search engines and AI crawlers: we practise what we sell.
const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "GoogleOther", "Applebot-Extended", "Bingbot", "meta-externalagent", "DuckAssistBot", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }, ...aiBots.map((b) => ({ userAgent: b, allow: "/", disallow: ["/api/"] }))],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
