export default async function handler(req, res) {
  const backend = (process.env.BACKEND_URL || process.env.VITE_BACKEND_URL || "https://uonogamesapk-com-iau6.onrender.com").replace(/\\/$/, "");
  try {
    const upstream = await fetch(`${backend}/api/sitemap.xml`, {
      headers: { Accept: "application/xml, text/xml" }
    });
    if (!upstream.ok) return res.status(502).json({ error: "Unable to retrieve the live sitemap from the app service." });
    const xml = await upstream.text();
    if (!xml.includes("<urlset") || !xml.includes("https://newyono.games/")) {
      return res.status(502).json({ error: "The upstream sitemap response did not pass validation." });
    }
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).send(xml);
  } catch {
    return res.status(502).json({ error: "Sitemap service temporarily unavailable." });
  }
}
