import { Helmet } from "react-helmet-async";

const SITE_URL = "https://newyono.games";
const SITE_NAME = "NewYono.Games";
const DEFAULT_TITLE = "NewYono.Games | Android Game & App Directory";
const DEFAULT_DESCRIPTION = "Explore Android games and apps on NewYono.Games. Read app details, check available versions and requirements, and find installation information before downloading.";
const DEFAULT_OG = `${SITE_URL}/logo-v2.png`;

export function canonicalize(input) {
  try {
    const url = new URL(input || SITE_URL, SITE_URL);
    // Keep the primary hostname even if an old www or legacy URL is passed.
    url.protocol = "https:";
    url.hostname = "newyono.games";
    url.port = "";
    url.hash = "";
    url.search = "";
    if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, "");
    return url.toString();
  } catch {
    return SITE_URL;
  }
}

function cleanMetaText(value) {\n  return String(value || "").replace(/<[^>]*>/g, " ").replace(/\\s+/g, " ").trim();\n}\n\nfunction absoluteUrl(value) {
  if (!value) return DEFAULT_OG;
  try {
    return new URL(value, SITE_URL).toString();
  } catch {
    return DEFAULT_OG;
  }
}

export default function SEOHead({
  title,
  description,
  keywords,
  image,
  canonical,
  noindex = false,
  structuredData,
  type = "website",
}) {
  const seoTitle = cleanMetaText(title || DEFAULT_TITLE).slice(0, 65);
  const seoDescription = cleanMetaText(description || DEFAULT_DESCRIPTION).slice(0, 160);
  const seoImage = absoluteUrl(image);
  const seoCanonical = canonicalize(canonical || SITE_URL);
  const robots = noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large";
  const schema = structuredData
    ? (Array.isArray(structuredData) ? structuredData : [structuredData])
    : [];

  return (
    <Helmet>
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      {keywords ? <meta name="keywords" content={String(keywords).slice(0, 500)} /> : null}
      <meta name="robots" content={robots} />
      <link rel="canonical" href={seoCanonical} />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:url" content={seoCanonical} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />
      {schema.map((item, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(item)}
        </script>
      ))}
    </Helmet>
  );
}
