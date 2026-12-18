/* Pre-build: writes the source HTML shell for every route, the sitemap and
   the 404 page. Head markup comes from scripts/head-template.js so the
   pre-build and the published build stay identical. */
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { routePages } from './routes.js';
import { buildHead } from './head-template.js';
import { SITE_URL, DOCTORS } from '../site-config.js';
import { clinics } from '../location-content.js';

const today = new Date().toISOString().slice(0, 10);
const sitemapPaths = [
  '',
  'doctors/dr-parvinder-singh-arora',
  'doctors/dr-simrandeep-kaur',
  ...routePages.map(route => route.path)
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths
  .map(path => `  <url><loc>${SITE_URL}/${path ? `${path}/` : ''}</loc><lastmod>${today}</lastmod><changefreq>${path ? 'monthly' : 'weekly'}</changefreq><priority>${path ? (path.includes('/') ? '0.6' : '0.8') : '1.0'}</priority></url>`)
  .join('\n')}\n</urlset>\n`;
await writeFile(resolve('public/sitemap.xml'), sitemap, 'utf8');
await writeFile(resolve('sitemap.xml'), sitemap, 'utf8');

await writeFile(
  resolve('public/robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  'utf8'
);
await writeFile(
  resolve('robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  'utf8'
);

/* Home and the two doctor profiles are Vite entry points, so they are
   generated from the same head template rather than hand-maintained. */
const clinicNode = (home) => ({
  "@type": ["MedicalClinic", "LocalBusiness"],
  "@id": `${SITE_URL}/#clinic-${home.key}`,
  name: home.name,
  branchCode: home.key,
  url: `${SITE_URL}/locations/${home.key}/`,
  telephone: home.phone,
  email: home.email,
  medicalSpecialty: ["Orthopedic", "Gynecologic", "Reproductive"],
  address: {
    "@type": "PostalAddress",
    streetAddress: home.streetAddress,
    addressLocality: home.locality,
    addressRegion: home.region,
    postalCode: home.postalCode,
    addressCountry: home.country
  },
  ...(home.geo ? { geo: { "@type": "GeoCoordinates", latitude: home.geo.lat, longitude: home.geo.lng } } : {}),
  hasMap: home.maps.place,
  openingHoursSpecification: home.openingHours.map(slot => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: slot.days,
    opens: slot.opens,
    closes: slot.closes
  })),
  parentOrganization: { "@id": `${SITE_URL}/#organization` }
});

const entryPages = [
  {
    file: 'index.html',
    path: '',
    title: 'Orthopaedic & IVF Clinic in Janakpuri | GAD Clinics',
    description: 'Orthopaedic, joint replacement, IVF, fertility and gynaecology consultations at GAD Advanced Clinics, Janakpuri and Rajouri Garden, West Delhi.',
    /* Frame 0 of ortho-hero.mp4, used as the hero video's poster. The hero
       is client-rendered, so without this the poster — the page's LCP
       element — isn't discovered until the bundle has parsed. */
    preload: ['/ortho-hero-frame0.webp'],
    schema: {
      "@context": "https://schema.org",
      "@graph": Object.values(clinics).map(clinicNode)
    }
  },
  ...DOCTORS.map(doctor => ({
    file: `doctors/${doctor.slug}/index.html`,
    preload: [doctor.portrait],
    path: `doctors/${doctor.slug}`,
    title: `${doctor.name} | ${doctor.title.replace('Consultant ', '')} in Janakpuri`,
    description: `${doctor.name}, ${doctor.title} (${doctor.degrees}) at GAD Advanced Clinics, Janakpuri and Rajouri Garden, West Delhi. Book a consultation.`,
    schema: {
      "@context": "https://schema.org",
      "@type": "Physician",
      "@id": `${SITE_URL}/doctors/${doctor.slug}/#physician`,
      name: doctor.name,
      url: `${SITE_URL}/doctors/${doctor.slug}/`,
      image: `${SITE_URL}${doctor.image}`,
      jobTitle: doctor.title,
      medicalSpecialty: doctor.specialty,
      ...(doctor.sameAs?.length ? { sameAs: doctor.sameAs } : {}),
      worksFor: { "@id": `${SITE_URL}/#organization` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "C5A 321 A, Janak Puri",
        addressLocality: "Janakpuri",
        addressRegion: "Delhi",
        postalCode: "110058",
        addressCountry: "IN"
      }
    }
  }))
];

for (const page of entryPages) {
  const target = resolve(page.file);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, buildHead({
    title: page.title,
    description: page.description,
    path: page.path,
    schema: page.schema,
    preload: page.preload,
    assets: null
  }), 'utf8');
}

for (const route of routePages) {
  const file = resolve(route.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, buildHead({
    title: route.title,
    description: route.description,
    path: route.path,
    schema: route.schema,
    assets: null
  }), 'utf8');
}
console.log(`generate-routes: ${routePages.length} routes, ${sitemapPaths.length} sitemap URLs, base ${SITE_URL}`);
