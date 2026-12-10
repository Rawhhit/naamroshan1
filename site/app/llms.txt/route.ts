import { site } from "@/lib/site";
import { pages } from "@/lib/pages";

export const dynamic = "force-static";

export function GET() {
  const body = `# NaamRoshan

> ${site.description}

NaamRoshan is an Indian service that helps local businesses (starting with ${site.firstVertical}) get named when customers ask AI assistants for a recommendation. We check ${site.engines.join(", ")} with questions in English and Hinglish, report plain counts ("named in X of 15 answers", never a made-up score), and do the fixes with the owner's approval. Updates go on WhatsApp. Prices are in rupees.

## Pages
${pages.map((p) => `- [${p.title}](${site.url}${p.path === "/" ? "" : p.path}): ${p.summary}`).join("\n")}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
