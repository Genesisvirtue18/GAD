/* Shared <head> builder used by both generate-routes.js (source HTML) and
   publish-routes.js (built HTML), so the two can never drift apart. */
import { SITE_URL, SOCIAL } from "../site-config.js";

const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export const jsonLd = (schema, marker = "data-page-schema=\"page\"") =>
  schema
    ? `<script type="application/ld+json" ${marker}>${JSON.stringify(
        schema,
      ).replaceAll("<", "\\u003c")}</script>`
    : "";

/* Does a route's own schema already carry breadcrumbs? */
const hasBreadcrumb = (schema) => {
  if (!schema) return false;
  const nodes = schema["@graph"] || [schema];
  return nodes.some((node) => node["@type"] === "BreadcrumbList");
};

/* Organization + WebSite, emitted on every page so the entity is
   unambiguous sitewide. Clinic/branch detail lives on the location pages. */
export const siteSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["MedicalOrganization", "Organization"],
      "@id": `${SITE_URL}/#organization`,
      name: SOCIAL.siteName,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/joint-replacement-logo.png`,
      image: `${SITE_URL}${SOCIAL.image}`,
      telephone: "+91 98711 89004",
      email: "prvndr4@gmail.com",
      medicalSpecialty: ["Orthopedic", "Gynecologic", "Reproductive"],
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "C5A 321 A, Janak Puri",
          addressLocality: "Janakpuri",
          addressRegion: "Delhi",
          postalCode: "110058",
          addressCountry: "IN",
        },
        {
          "@type": "PostalAddress",
          streetAddress: "E 22, G1-A, Block G, Rajouri Garden",
          addressLocality: "Rajouri Garden",
          addressRegion: "Delhi",
          postalCode: "110027",
          addressCountry: "IN",
        },
      ],
      areaServed: { "@type": "City", name: "New Delhi" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SOCIAL.siteName,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
});

/* Breadcrumbs derived from the route path. */
export const breadcrumbSchema = (path, title) => {
  const parts = path.split("/").filter(Boolean);
  const label = (segment) =>
    segment
      .replaceAll("-", " ")
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .replace(/\bIvf\b/g, "IVF");
  const items = [["Home", "/"]];
  parts.forEach((segment, index) => {
    const isLast = index === parts.length - 1;
    items.push([
      isLast ? title.split("|")[0].trim() : label(segment),
      `/${parts.slice(0, index + 1).join("/")}/`,
    ]);
  });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, item], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${item}`,
    })),
  };
};

/* `assets` is "" for the source template (Vite injects the module script)
   or {css, js} for the published build. */
export function buildHead({ title, description, path, schema, assets, preload }) {
  const url = `${SITE_URL}/${path ? `${path}/` : ""}`;
  const image = `${SITE_URL}${SOCIAL.image}`;
  const fonts = assets
    ? ""
    : `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600&display=swap"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600&display=swap" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600&display=swap"></noscript>`;
  const stylesheet = assets ? `<link rel="stylesheet" href="${assets.css}">` : "";
  /* Gives the LCP image a head start instead of waiting for the bundle. */
  const preloads = (preload || [])
    .map((href) => `<link rel="preload" as="image" href="${href}" fetchpriority="high">`)
    .join("");
  const script = assets
    ? []
        .concat(assets.js)
        .map((src) => `<script type="module" crossorigin src="${src}"></script>`)
        .join("")
    : `<script type="module" src="/src/main.jsx"></script>`;
  return `<!doctype html>
<html lang="en-IN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="${SOCIAL.themeColor}"><title>${esc(
    title,
  )}</title><meta name="description" content="${esc(
    description,
  )}"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(
    SOCIAL.siteName,
  )}"><meta property="og:locale" content="${SOCIAL.locale}"><meta property="og:title" content="${esc(
    title,
  )}"><meta property="og:description" content="${esc(
    description,
  )}"><meta property="og:url" content="${url}"><meta property="og:image" content="${image}"><meta property="og:image:width" content="${
    SOCIAL.imageWidth
  }"><meta property="og:image:height" content="${
    SOCIAL.imageHeight
  }"><meta property="og:image:alt" content="${esc(
    SOCIAL.imageAlt,
  )}"><meta name="twitter:card" content="${
    SOCIAL.twitterCard
  }"><meta name="twitter:title" content="${esc(
    title,
  )}"><meta name="twitter:description" content="${esc(
    description,
  )}"><meta name="twitter:image" content="${image}"><meta name="twitter:image:alt" content="${esc(
    SOCIAL.imageAlt,
  )}"><link rel="icon" type="image/png" sizes="32x32" href="/favicon_io/favicon-32x32.png"><link rel="icon" type="image/png" sizes="16x16" href="/favicon_io/favicon-16x16.png"><link rel="shortcut icon" href="/favicon_io/favicon.ico"><link rel="apple-touch-icon" sizes="180x180" href="/favicon_io/apple-touch-icon.png"><link rel="manifest" href="/favicon_io/site.webmanifest">${fonts}${preloads}${stylesheet}${jsonLd(siteSchema(), 'data-site-schema="site"')}${
    hasBreadcrumb(schema) ? "" : jsonLd(breadcrumbSchema(path, title))
  }${schema ? jsonLd(schema) : ""}</head><body><div id="app" class="block"></div>${script}</body></html>`;
}
