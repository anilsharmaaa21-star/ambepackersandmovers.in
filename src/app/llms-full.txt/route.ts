import { buildLlmsFullTxt } from "@/lib/llms";

/** /llms-full.txt – every page's content as one Markdown file for AI assistants. Prerendered at build. */
export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, must-revalidate" },
  });
}
