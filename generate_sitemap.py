from pathlib import Path

SITEMAP_INDEX = """<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://newyono.games/api/sitemap.xml</loc>
  </sitemap>
</sitemapindex>
"""


def generate_sitemap():
    output = Path(__file__).parent / "frontend" / "public" / "sitemap.xml"
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(SITEMAP_INDEX, encoding="utf-8")
    print(f"Updated sitemap index: {output}")


if __name__ == "__main__":
    generate_sitemap()
