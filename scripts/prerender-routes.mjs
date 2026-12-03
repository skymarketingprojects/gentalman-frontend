import fs from "node:fs";
import path from "node:path";
import rawData from "../src/data/locations.json" with { type: "json" };
import { SITE_URL, getSeoPayload } from "../src/lib/seo-shared.mjs";

const distDir = path.resolve("dist");
const indexPath = path.join(distDir, "index.html");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function replaceTag(html, regex, replacement) {
  return regex.test(html) ? html.replace(regex, () => replacement) : html;
}

function injectSeo(templateHtml, location) {
  const { title, description, canonical, image, jsonLd } = getSeoPayload(location);
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeCanon = escapeHtml(canonical);
  const safeImage = escapeHtml(image);

  let out = templateHtml;
  out = replaceTag(out, /<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  out = replaceTag(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  out = replaceTag(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanon}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeCanon}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${safeImage}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${safeImage}" />`
  );
  out = replaceTag(
    out,
    /<script id="seo-json-ld" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="seo-json-ld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  );

  const noscriptHtml = location
    ? `<noscript><main><h1>${escapeHtml(location.title)}</h1><p>${escapeHtml(location.address)}</p><p>${escapeHtml(location.hoursNote)}</p><p>Phone: ${escapeHtml(location.phone)}</p><p><a href="/">All Gurugram Locations</a></p></main></noscript>`
    : `<noscript><main><h1>${escapeHtml(rawData.brand.name)} - Gurugram Boutiques</h1><ul>${rawData.locations
        .map(
          (loc) =>
            `<li><a href="/locations/${escapeHtml(loc.slug)}">${escapeHtml(loc.title)}</a> - ${escapeHtml(loc.address)}</li>`
        )
        .join("")}</ul></main></noscript>`;

  out = out.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptHtml}`);
  return out;
}

function buildSitemapXml() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = [
    { loc: `${SITE_URL}/`, priority: "1.0" },
    ...rawData.locations.map((loc) => ({
      loc: `${SITE_URL}/locations/${loc.slug}`,
      priority: loc.gmbVerified ? "0.9" : "0.8",
    })),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
}

const baseHtml = fs.readFileSync(indexPath, "utf8");

// 1. Inject homepage SEO JSON-LD and noscript directory into dist/index.html
fs.writeFileSync(indexPath, injectSeo(baseHtml, null), "utf8");

// 2. Emit static per-location HTML files: dist/locations/<slug>/index.html
for (const location of rawData.locations) {
  const routeDir = path.join(distDir, "locations", location.slug);
  fs.mkdirSync(routeDir, { recursive: true });
  fs.writeFileSync(path.join(routeDir, "index.html"), injectSeo(baseHtml, location), "utf8");
}

// 3. Keep dist/sitemap.xml and public/sitemap.xml synced
const sitemapXml = buildSitemapXml();
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.resolve("public", "sitemap.xml"), sitemapXml, "utf8");

console.log(
  `Pre-rendered SEO metadata for / and ${rawData.locations.length} location routes.`
);
