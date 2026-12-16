/* ═══════════════════════════════════════════════════════════════════════
   GAD CLINICS — runtime SEO safety net
   Belt-and-braces for things the static head cannot know at build time.
   The authoritative staging block is the X-Robots-Tag header in
   vercel.json; this adds the meta tag as a second line of defence for
   any host that is not the production domain.
   ═══════════════════════════════════════════════════════════════════════ */

import { PRODUCTION_HOST } from "./site-config.js";

export function applyRuntimeSeo() {
  if (typeof document === "undefined") return;

  const host = window.location.hostname;
  const isProduction = host === PRODUCTION_HOST || host === `www.${PRODUCTION_HOST}`;
  const isLocal = host === "localhost" || host === "127.0.0.1";

  if (!isProduction && !isLocal) {
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.name = "robots";
      document.head.prepend(robots);
    }
    robots.content = "noindex, nofollow";
  }
}

/* Safe meta/link writers — page renderers used to assume these tags always
   exist, which threw on any page whose shell was missing one. */
export function setMeta(selector, value, attribute = "content") {
  const node = document.querySelector(selector);
  if (node && value) node[attribute] = value;
  return Boolean(node);
}
