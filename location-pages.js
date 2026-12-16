/* ═══════════════════════════════════════════════════════════════════════
   GAD CLINICS — Nearby location pages (renderer)
   Reusable markup builders covering both consulting locations. Each area
   resolves its own clinic, so the address, hours, map and CTA on a page
   always point at the location nearest that area.
   Reuses the existing site classes (.page-hero, .section,
   .treatment-content-grid, .specialty-treatment-list,
   .service-faq-section, .service-final-cta) so the pages inherit the
   current design, colours, typography and responsive rules unchanged.
   ═══════════════════════════════════════════════════════════════════════ */

import {
  clinicFor,
  clinics,
  locationAreas,
  locationHref,
  locationSchema,
  locationServiceGroups,
  locationSlugs,
  locationsHubSchema,
  site,
  slugsByClinic,
} from "./location-content.js";

/* Attributes need &amp; inside href values. */
const attr = (value) => String(value).replaceAll("&", "&amp;");

const waHref = (home, context) =>
  attr(
    `https://wa.me/${home.whatsapp}?text=${encodeURIComponent(
      `Hi, I would like to book a consultation at GAD Advanced Clinics, ${home.locality}.${
        context ? ` I am from ${context}.` : ""
      }`,
    )}`,
  );

function setHead({ title, description, canonicalPath, schema }) {
  document.title = title;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) descriptionMeta.content = description;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = `${site}${canonicalPath}`;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = title;
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.content = description;
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = `${site}${canonicalPath}`;
  document
    .querySelectorAll("script[data-page-schema]")
    .forEach((node) => node.remove());
  if (schema) {
    const node = document.createElement("script");
    node.type = "application/ld+json";
    node.dataset.pageSchema = "location";
    node.textContent = JSON.stringify(schema);
    document.head.append(node);
  }
}

const breadcrumbs = (trail) =>
  `<nav class="breadcrumbs" aria-label="Breadcrumb">${trail
    .map(([label, href], index) =>
      index === trail.length - 1
        ? `<span aria-current="page">${label}</span>`
        : `<a href="${href}">${label}</a><span>/</span>`,
    )
    .join("")}</nav>`;

const heroActions = (home, context) =>
  `<div class="loc-hero-actions">
    <a class="btn" href="/appointment/">Book an appointment <span data-react-icon="arrow-out"></span></a>
    <a class="btn secondary" href="${home.phoneHref}"><span data-react-icon="phone"></span> Call ${home.phone}</a>
    <a class="btn secondary loc-btn-whatsapp" href="${waHref(home, context)}" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp <span data-react-icon="arrow-out"></span></a>
  </div>`;

const quickFacts = (home, addressLabel) =>
  `<ul class="loc-hero-facts">
    <li><span data-react-icon="location"></span><span><strong>${addressLabel || "Your nearest clinic"}</strong>${home.address} ${home.postalCode}</span></li>
    <li><span data-react-icon="clock"></span><span><strong>Clinic hours</strong>${home.hours}</span></li>
    <li><span data-react-icon="doctor"></span><span><strong>Specialities</strong>Orthopaedics, IVF, fertility and gynaecology</span></li>
  </ul>`;

/* The other location, with a link to its own area page. */
function altClinicNote(home) {
  const other =
    home.key === "janakpuri" ? clinics["rajouri-garden"] : clinics.janakpuri;
  const otherSlug = other.key === "janakpuri" ? "janakpuri" : "rajouri-garden";
  return `<p class="loc-alt-clinic"><strong>Also consulting at ${other.locality}</strong>${other.address} ${other.postalCode} · ${other.hoursShort}. <a href="${locationHref(otherSlug)}">See the ${other.locality} page <span data-react-icon="arrow-right"></span></a></p>`;
}

const clinicCard = (area, home) =>
  `<aside class="treatment-quick-card loc-clinic-card">
    <span class="eyebrow">VISITING FROM ${area.name.toUpperCase()}</span>
    <h3>${home.shortName}</h3>
    <p class="loc-clinic-address">${home.address}<br>${home.locality}, ${home.region} ${home.postalCode}</p>
    <ul class="loc-clinic-meta">
      <li><span data-react-icon="clock"></span><span>${home.hours}</span></li>
      <li><span data-react-icon="phone"></span><a href="${home.phoneHref}">${home.phone}</a></li>
      <li><span data-react-icon="email"></span><a href="mailto:${home.email}">${home.email}</a></li>
    </ul>
    <a class="btn" href="${attr(home.maps.place)}" target="_blank" rel="noopener noreferrer">Get directions <span data-react-icon="arrow-out"></span></a>
    <a class="text-link" href="/appointment/">Request an appointment <span data-react-icon="arrow-right"></span></a>
    ${altClinicNote(home)}
  </aside>`;

function serviceGroups(area, home, { treatments, treatmentHref, doctors }) {
  return locationServiceGroups
    .map((group) => {
      const doctor = doctors[group.doctor];
      const copy = group.key === "ortho" ? area.orthoCopy : area.ivfCopy;
      const links = group.slugs
        .map(
          (slug) =>
            `<a href="${treatmentHref(slug)}"><span>${treatments[slug][0]}</span><span data-react-icon="arrow-out"></span></a>`,
        )
        .join("");
      return `<article class="loc-service-group loc-service-${group.key}">
        <span class="eyebrow">${group.label}</span>
        <h3>${group.heading} for ${area.name}</h3>
        <p>${copy}</p>
        <p class="loc-service-doctor"><a href="${group.doctorUrl}"><strong>${doctor.name}</strong><small>${doctor.title} · ${doctor.experience}</small></a></p>
        <div class="specialty-treatment-list">${links}</div>
        <a class="text-link" href="${group.landing}">View all ${group.key === "ortho" ? "orthopaedic" : "IVF and gynaecology"} treatments <span data-react-icon="arrow-right"></span></a>
      </article>`;
    })
    .join("");
}

const areaLinkList = (slugs) =>
  `<div class="specialty-treatment-list loc-nearby-list">${slugs
    .map(
      (key) =>
        `<a href="${locationHref(key)}"><span>Clinic near ${locationAreas[key].name}</span><span data-react-icon="arrow-out"></span></a>`,
    )
    .join("")}</div>`;

/* ── Individual area page ── */
export function locationPage(slug, context) {
  const area = locationAreas[slug];
  if (!area) return locationsHubPage(context);
  const { header, footer } = context;
  const home = clinicFor(slug);
  const sameCluster = slugsByClinic(area.clinic).filter((key) => key !== slug);
  const otherCluster = locationSlugs.filter(
    (key) => locationAreas[key].clinic !== area.clinic,
  );
  const otherClinic =
    home.key === "janakpuri" ? clinics["rajouri-garden"] : clinics.janakpuri;

  setHead({
    title: area.title,
    description: area.description,
    canonicalPath: locationHref(slug),
    schema: locationSchema(slug),
  });

  return `${header()}<main class="location-page">
    <section class="page-hero loc-hero">
      <div class="wrap">
        ${breadcrumbs([
          ["Home", "/"],
          ["Nearby Locations", "/locations/"],
          [area.name],
        ])}
        <span class="eyebrow">${area.eyebrow}</span>
        <h1>${area.h1}</h1>
        <p>${area.lede}</p>
        ${heroActions(home, area.name)}
        ${quickFacts(home, `Nearest clinic · ${home.locality}`)}
      </div>
    </section>

    <section class="section treatment-content-section">
      <div class="wrap treatment-content-grid">
        <article class="treatment-copy-block">
          <span class="eyebrow">CARE CLOSE TO ${area.name.toUpperCase()}</span>
          <h2>Consulting specialists a short journey from ${area.name}.</h2>
          ${area.intro.map((paragraph) => `<p>${paragraph}</p>`).join("")}
          <p>${area.localValue}</p>
          <p class="treatment-medical-note">This page explains where care is available and how to reach the clinic. It is not a diagnosis or a treatment recommendation, and the right approach always depends on an individual clinical assessment.</p>
        </article>
        ${clinicCard(area, home)}
      </div>
    </section>

    <section class="section soft loc-travel-section">
      <div class="wrap">
        <div class="service-section-heading">
          <span class="eyebrow">GETTING HERE</span>
          <h2>Reaching the ${home.locality} clinic from ${area.name}.</h2>
          <p>Travel times vary with traffic. If you are unsure of the approach, the clinic team can guide you over the phone.</p>
        </div>
        <div class="loc-travel-grid">
          <div class="loc-travel-card"><span data-react-icon="pin"></span><h3>By road</h3><p>${area.travel.drive}</p></div>
          <div class="loc-travel-card"><span data-react-icon="arrow-right"></span><h3>By metro</h3><p>${area.travel.metro}</p></div>
          <div class="loc-travel-card"><span data-react-icon="location"></span><h3>Main route</h3><p>${area.travel.road}</p></div>
        </div>
        <div class="loc-landmark-block">
          <h3>Nearby landmarks</h3>
          <ul class="loc-chips">${area.landmarks.map((landmark) => `<li>${landmark}</li>`).join("")}</ul>
          <h3>Areas commonly served from here</h3>
          <ul class="loc-chips loc-chips-soft">${area.covers.map((place) => `<li>${place}</li>`).join("")}</ul>
        </div>
      </div>
    </section>

    <section class="section loc-services-section">
      <div class="wrap">
        <div class="service-section-heading">
          <span class="eyebrow">WHAT YOU CAN CONSULT ABOUT</span>
          <h2>Orthopaedic and IVF care from one practice.</h2>
          <p>Both specialities are offered by GAD Advanced Clinics, so patients from ${area.name} do not need to travel to two different places.</p>
        </div>
        <div class="loc-service-grid">${serviceGroups(area, home, context)}</div>
        <p class="disclaimer">Treatment recommendations depend on individual assessment and should be discussed with a qualified clinician.</p>
      </div>
    </section>

    <section class="section soft loc-map-section">
      <div class="wrap loc-map-grid">
        <div>
          <span class="eyebrow">FIND US</span>
          <h2>${home.locality}.</h2>
          <p>The clinic is at ${home.address} ${home.postalCode}. Open the map for turn-by-turn directions from ${area.name}, or call ahead if you are already close by.</p>
          <div class="loc-map-actions">
            <a class="btn" href="${attr(home.maps.place)}" target="_blank" rel="noopener noreferrer">Open in Google Maps <span data-react-icon="arrow-out"></span></a>
            <a class="text-link" href="/locations/">See both clinic locations <span data-react-icon="arrow-right"></span></a>
          </div>
        </div>
        <div class="map"><iframe title="Map to GAD Advanced Clinics, ${home.address}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${attr(home.maps.embed)}"></iframe></div>
      </div>
    </section>

    <section class="service-faq-section">
      <div class="wrap">
        <div class="service-section-heading">
          <span class="eyebrow">COMMON QUESTIONS</span>
          <h2>FAQs from patients near ${area.name}.</h2>
          <p>Questions the clinic is often asked about reaching the practice, booking and what the first visit covers.</p>
        </div>
        <div class="faq service-faq-list">${area.faqs
          .map(
            ([question, answer]) =>
              `<details><summary>${question}<span class="faq-toggle-icon"><span data-react-icon="plus" class="faq-plus"></span><span data-react-icon="minus" class="faq-minus"></span></span></summary><p>${answer}</p></details>`,
          )
          .join("")}</div>
      </div>
    </section>

    <section class="section loc-nearby-section">
      <div class="wrap">
        <div class="service-section-heading">
          <span class="eyebrow">OTHER AREAS WE SERVE</span>
          <h2>Nearby neighbourhoods.</h2>
          <p>Areas closest to the ${home.locality} clinic.</p>
        </div>
        ${areaLinkList(sameCluster)}
        <div class="service-section-heading loc-nearby-split">
          <h3>Closer to the ${otherClinic.locality} clinic</h3>
          <p>${otherClinic.address} ${otherClinic.postalCode} · ${otherClinic.hoursShort}</p>
        </div>
        ${areaLinkList(otherCluster)}
        <a class="text-link loc-hub-link" href="/locations/">See all areas served <span data-react-icon="arrow-right"></span></a>
      </div>
    </section>

    <section class="service-final-cta">
      <div class="wrap">
        <span class="eyebrow">YOUR NEXT STEP · ${area.name.toUpperCase()}</span>
        <h2>Request a consultation at the ${home.locality} clinic.</h2>
        <p>Share a few details and the clinic team will contact you to confirm a suitable time.</p>
        <a class="btn" href="/appointment/">Book a consultation <span data-react-icon="arrow-out"></span></a>
        <a class="service-call-link" href="${home.phoneHref}">Call ${home.phone}</a>
      </div>
    </section>
  </main>${footer()}`;
}

/* ── Hub page: both clinics and every area ── */
export function locationsHubPage({ header, footer }) {
  setHead({
    title: "Our Clinic Locations in West Delhi | GAD Advanced Clinics",
    description:
      "GAD Advanced Clinics consults from Janakpuri and Rajouri Garden, serving Vikaspuri, Uttam Nagar, Tilak Nagar, Punjabi Bagh, Kirti Nagar and nearby West Delhi areas.",
    canonicalPath: "/locations/",
    schema: locationsHubSchema(),
  });

  const clinicPanels = Object.values(clinics)
    .map(
      (home) => `<article class="loc-clinic-panel">
        <span class="eyebrow">${home.locality.toUpperCase()}</span>
        <h3>${home.shortName}</h3>
        <p class="loc-clinic-address">${home.address}<br>${home.locality}, ${home.region} ${home.postalCode}</p>
        <ul class="loc-clinic-meta">
          <li><span data-react-icon="clock"></span><span>${home.hours}</span></li>
          <li><span data-react-icon="phone"></span><a href="${home.phoneHref}">${home.phone}</a></li>
        </ul>
        <div class="map"><iframe title="Map to GAD Advanced Clinics, ${home.address}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${attr(home.maps.embed)}"></iframe></div>
        <div class="loc-map-actions">
          <a class="btn" href="${attr(home.maps.place)}" target="_blank" rel="noopener noreferrer">Get directions <span data-react-icon="arrow-out"></span></a>
          <a class="text-link" href="${waHref(home, "")}" target="_blank" rel="noopener noreferrer">WhatsApp this clinic <span data-react-icon="arrow-right"></span></a>
        </div>
      </article>`,
    )
    .join("");

  const areaCards = (slugs) =>
    `<div class="treatment-grid loc-area-grid">${slugs
      .map((slug) => {
        const area = locationAreas[slug];
        return `<a class="treatment-card loc-area-card" href="${locationHref(slug)}">
          <span class="treatment-card-copy">
            <span class="treatment-mark"><span data-react-icon="location"></span></span>
            <h3>${area.name}</h3>
            <p>${area.lede}</p>
            <span class="loc-area-meta">${area.pin} · ${
              slug === area.clinic ? "Clinic located here" : "Short trip to the clinic"
            }</span>
            <span class="text-link">View ${area.name} page <span data-react-icon="arrow-right"></span></span>
          </span>
        </a>`;
      })
      .join("")}</div>`;

  const clusterSection = (clinicKey, modifier) => {
    const home = clinics[clinicKey];
    return `<section class="section${modifier}">
      <div class="wrap">
        <div class="service-section-heading">
          <span class="eyebrow">NEAREST TO ${home.locality.toUpperCase()}</span>
          <h2>Areas served from the ${home.locality} clinic.</h2>
          <p>${home.address} ${home.postalCode} · ${home.hours}</p>
        </div>
        ${areaCards(slugsByClinic(clinicKey))}
      </div>
    </section>`;
  };

  return `${header()}<main class="location-page location-hub">
    <section class="page-hero loc-hero">
      <div class="wrap">
        ${breadcrumbs([["Home", "/"], ["Nearby Locations"]])}
        <span class="eyebrow">OUR LOCATIONS · WEST DELHI</span>
        <h1>Two clinics across West Delhi</h1>
        <p>GAD Advanced Clinics consults from Janakpuri and Rajouri Garden, serving the surrounding neighbourhoods with orthopaedic, IVF, fertility and gynaecology care. Find the location and the area page closest to you.</p>
        ${heroActions(clinics.janakpuri, "")}
      </div>
    </section>

    <section class="section loc-clinics-section">
      <div class="wrap">
        <div class="service-section-heading">
          <span class="eyebrow">OUR CLINICS</span>
          <h2>Where we consult.</h2>
          <p>Both locations belong to the same practice, with the same specialists. They differ mainly in opening hours.</p>
        </div>
        <div class="loc-clinic-grid">${clinicPanels}</div>
      </div>
    </section>

    ${clusterSection("janakpuri", " soft")}
    ${clusterSection("rajouri-garden", "")}

    <section class="service-final-cta">
      <div class="wrap">
        <span class="eyebrow">YOUR NEXT STEP</span>
        <h2>Book a consultation at either clinic.</h2>
        <p>Request an appointment and the clinic team will confirm the location and a time that works for you.</p>
        <a class="btn" href="/appointment/">Book a consultation <span data-react-icon="arrow-out"></span></a>
        <a class="service-call-link" href="${clinics.janakpuri.phoneHref}">Call ${clinics.janakpuri.phone}</a>
      </div>
    </section>
  </main>${footer()}`;
}
