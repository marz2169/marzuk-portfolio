import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Serve a standalone document at build time. Its canvas animations, fonts and
// page-wide styles stay isolated from the accounting layout in both directions.
export const dynamic = "force-static";

export async function GET() {
  const file = join(process.cwd(), "src/app/engineering/portfolio.html");
  const html = await readFile(file, "utf8");
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
