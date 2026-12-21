import type { LocationItem } from "../data/locations";
import { getSeoPayload } from "./seo-shared.mjs";

function upsertMeta(attrName: "name" | "property", attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attrName}="${attrValue}"]`
  );
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(data: unknown) {
  let el = document.getElementById("seo-json-ld") as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.id = "seo-json-ld";
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function applyRouteSeo(target: LocationItem | "contact" | undefined) {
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
  } = getSeoPayload(target ?? null);

  document.title = title;
  upsertCanonical(canonical);
  upsertMeta("name", "description", description);
  upsertMeta("name", "keywords", keywords);
  upsertMeta("name", "geo.position", geoPosition);
  upsertMeta("name", "ICBM", icbm);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", canonical);
  upsertMeta("property", "og:image", image);
  upsertMeta("property", "og:image:alt", imageAlt);
  upsertMeta("property", "og:image:width", String(imageWidth));
  upsertMeta("property", "og:image:height", String(imageHeight));
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", image);
  upsertMeta("name", "twitter:image:alt", imageAlt);
  upsertJsonLd(jsonLd);
}
