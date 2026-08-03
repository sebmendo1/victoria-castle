import { buildPlainTextResume } from "@/lib/person-schema";

export function GET() {
  const body = buildPlainTextResume();
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
