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

function injectSeo(templateHtml, target) {
  const sector83 =
    rawData.locations.find((loc) => loc.slug === "sector-83") ??
    rawData.locations[0];
  const isContact = target === "contact";
  const location = isContact ? null : target;
  const {
    title,
    description,
    keywords,
    canonical,
    image,
    imageAlt,
    imageWidth,
    imageHeight,
    geoPosition,
    icbm,
    jsonLd,
  } = getSeoPayload(target);
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeKeywords = escapeHtml(keywords);
  const safeCanon = escapeHtml(canonical);
  const safeImage = escapeHtml(image);
  const safeImageAlt = escapeHtml(imageAlt);

  let out = templateHtml;
  out = replaceTag(out, /<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  out = replaceTag(
    out,
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="keywords"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="${safeKeywords}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="geo\.position"\s+content="[^"]*"\s*\/?>/,
    `<meta name="geo.position" content="${escapeHtml(geoPosition)}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="ICBM"\s+content="[^"]*"\s*\/?>/,
    `<meta name="ICBM" content="${escapeHtml(icbm)}" />`
  );
  out = replaceTag(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanon}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:title"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeCanon}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${safeImage}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image:alt"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${safeImageAlt}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:width" content="${imageWidth}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:height" content="${imageHeight}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:title"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:image"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${safeImage}" />`
  );
  out = replaceTag(
    out,
    /<meta\s+name="twitter:image:alt"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image:alt" content="${safeImageAlt}" />`
  );
  const preloadImage = isContact ? sector83.image : location?.image;
  if (preloadImage) {
    out = replaceTag(
      out,
      /<link\s+rel="preload"\s+as="image"\s+href="[^"]*"\s+fetchpriority="high"\s*\/?>/,
      `<link rel="preload" as="image" href="${escapeHtml(preloadImage)}" fetchpriority="high" />`
    );
  }
  out = replaceTag(
    out,
    /<script id="seo-json-ld" type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="seo-json-ld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  );

  const noscriptHtml = isContact
    ? `<noscript><main><h1>Contact ${escapeHtml(rawData.brand.name)} — ${escapeHtml(sector83.shortName)}</h1><p>${escapeHtml(sector83.address)}</p><p>${escapeHtml(sector83.hoursNote)}</p><p>Phone: ${escapeHtml(sector83.phone)}</p><p>Email: ${escapeHtml(rawData.brand.email)}</p><ul>${sector83.services.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul><p><a href="/">All Gurugram Locations</a></p></main></noscript>`
    : location
      ? `<noscript><main><h1>${escapeHtml(location.title)}</h1><p>${escapeHtml(location.address)}</p><p>${escapeHtml(location.hoursNote)}</p><p>Phone: ${escapeHtml(location.phone)}</p><ul>${location.services.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul><p><a href="/">All Gurugram Locations</a></p></main></noscript>`
      : `<noscript><main><h1>${escapeHtml(rawData.brand.name)} — ${escapeHtml(rawData.brand.subtitle)} Gurugram</h1><p>${escapeHtml(rawData.brand.hoursSummary)}</p><ul>${rawData.locations
          .map(
            (loc) =>
              `<li><a href="/locations/${escapeHtml(loc.slug)}/">${escapeHtml(loc.title)}</a> — ${escapeHtml(loc.address)} (${escapeHtml(loc.hoursToday)})</li>`
          )
          .join("")}<li><a href="/contact/">Contact ${escapeHtml(rawData.brand.name)} (${escapeHtml(sector83.shortName)})</a> — ${escapeHtml(sector83.phone)}</li></ul></main></noscript>`;

  out = out.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptHtml}`);
  return out;
}

function buildSitemapXml() {
  const today = new Date().toISOString().slice(0, 10);
  const sector83 =
    rawData.locations.find((loc) => loc.slug === "sector-83") ??
    rawData.locations[0];
  const urls = [
    {
      loc: `${SITE_URL}/`,
      priority: "1.0",
      imageLoc: `${SITE_URL}/images/web-hero.jpg`,
      imageTitle: "Bespoke embroidered black bandhgala suit at Gentlemen Cut & Stitch, The Raymond Shop Gurugram",
    },
    {
      loc: `${SITE_URL}/contact/`,
      priority: "0.9",
      imageLoc: `${SITE_URL}${sector83.image}`,
      imageTitle: sector83.imageAlt,
    },
    ...rawData.locations.map((loc) => ({
      loc: `${SITE_URL}/locations/${loc.slug}/`,
      priority: loc.gmbVerified ? "0.9" : "0.8",
      imageLoc: `${SITE_URL}${loc.image}`,
      imageTitle: loc.imageAlt,
    })),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u.priority}</priority>
    <image:image>
      <image:loc>${escapeHtml(u.imageLoc)}</image:loc>
      <image:title>${escapeHtml(u.imageTitle)}</image:title>
    </image:image>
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

// 3. Emit static contact HTML file: dist/contact/index.html
const contactDir = path.join(distDir, "contact");
fs.mkdirSync(contactDir, { recursive: true });
fs.writeFileSync(path.join(contactDir, "index.html"), injectSeo(baseHtml, "contact"), "utf8");

// 4. Keep dist/sitemap.xml and public/sitemap.xml synced
const sitemapXml = buildSitemapXml();
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");
fs.writeFileSync(path.resolve("public", "sitemap.xml"), sitemapXml, "utf8");

console.log(
  `Pre-rendered SEO metadata for /, /contact/, and ${rawData.locations.length} location routes.`
);
