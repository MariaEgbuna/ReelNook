import { getTrendingMovies } from "@/lib/tmdb";

// Movie text can contain & < > characters, which break XML if left as they are
function escapeXml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(request: Request) {
  const origin = new URL(request.url).origin;
  const movies = await getTrendingMovies("week");

  const items = movies
    .map((movie) => {
      const link = `${origin}/movie/${movie.id}`;
      return `    <item>
      <title>${escapeXml(movie.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <description>${escapeXml(movie.overview ?? "")}</description>
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>ReelNook: trending this week</title>
    <link>${origin}</link>
    <description>The movies trending this week on ReelNook.</description>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "s-maxage=3600, stale-while-revalidate",
    },
  });
}