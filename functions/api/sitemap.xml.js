export async function onRequest({ request, env }) {
  const backend = (env.BACKEND_URL || env.VITE_BACKEND_URL || "https://uonogamesapk-com-iau6.onrender.com").replace(/\/$/, "");
  try {
    const upstream = await fetch(`${backend}/api/sitemap.xml`, {
      headers: { Accept: "application/xml, text/xml" },
      signal: AbortSignal.timeout(12000)
    });
    if (!upstream.ok) {
      return new Response("Sitemap source is temporarily unavailable.", {
        status: 502,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
    const xml = await upstream.text();
    if (!xml.includes("<urlset") || !xml.includes("https://newyono.games/")) {
      return new Response("Sitemap source returned an invalid document.", {
        status: 502,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
    return new Response(xml, {
      status: 200,
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400"
      }
    });
  } catch {
    return new Response("Sitemap service temporarily unavailable.", {
      status: 502,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
    });
  }
}
