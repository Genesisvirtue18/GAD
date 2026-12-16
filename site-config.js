/* ═══════════════════════════════════════════════════════════════════════
   GAD CLINICS — single source of truth for the production domain.

   Set VITE_SITE_URL in the Vercel project (or a local .env) to override.
   Nothing else in the codebase should hardcode a domain, so switching to
   the custom domain is a one-value change.
   ═══════════════════════════════════════════════════════════════════════ */

const PRODUCTION_SITE = "https://gadadvancedorthogynaeandinfertilityclinics.in";

const fromNode =
  typeof process !== "undefined" && process.env
    ? process.env.VITE_SITE_URL || process.env.SITE_URL
    : undefined;

const fromVite =
  typeof import.meta !== "undefined" && import.meta.env
    ? import.meta.env.VITE_SITE_URL
    : undefined;

export const SITE_URL = String(fromNode || fromVite || PRODUCTION_SITE).replace(
  /\/+$/,
  "",
);

/* Hosts allowed to be indexed. Anything else (Vercel previews, the
   temporary *.vercel.app deployment) is marked noindex at runtime, and
   also by an X-Robots-Tag header in vercel.json. */
export const PRODUCTION_HOST = new URL(PRODUCTION_SITE).hostname;

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/* Shared social-card defaults. */
export const SOCIAL = {
  siteName: "GAD Advanced Ortho Gynae & Infertility Clinics",
  locale: "en_IN",
  image: "/og-image.jpg",
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt: "GAD Advanced Clinics — orthopaedic, IVF and gynaecology care in West Delhi",
  twitterCard: "summary_large_image",
  themeColor: "#366C9E",
};

/* Consultant entities for Physician schema on the doctor profile pages.
   Credentials here must match the profile copy in App.jsx. */
export const DOCTORS = [
  {
    slug: "dr-parvinder-singh-arora",
    name: "Dr. Parvinder Singh Arora",
    title: "Consultant Orthopaedic & Joint Replacement Surgeon",
    degrees: "MBBS, DNB (Ortho), MNAMS, FJR",
    specialty: "Orthopedic",
    image: "/doctor1.webp",
    portrait: "/about-ortho-dr.webp",
    sameAs: [
      "https://www.instagram.com/dr.parvindersinghortho/",
    ],
  },
  {
    slug: "dr-simrandeep-kaur",
    name: "Dr. Simrandeep Kaur",
    title: "Consultant Infertility, IVF & Endoscopic Surgeon",
    degrees: "MBBS, MD (Obstetrics & Gynaecology)",
    specialty: "Gynecologic",
    image: "/dr-simrandeep-kaur.webp",
    portrait: "/about-ivf-dr.webp",
    sameAs: [
      "https://www.facebook.com/DrSimrandeepKaurInfertilityIVFspecialist/",
    ],
  },
];
