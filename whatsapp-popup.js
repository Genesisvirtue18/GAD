/* ═══════════════════════════════════════════════════════════════════════
   GAD CLINICS — WhatsApp enquiry popup
   Shows up to MAX_SHOWS times per browsing session, counted in
   sessionStorage and carried across page navigation. The first
   appearance is on a short timer after load; later ones are triggered by
   scroll depth, with a cooldown so it never reappears straight after the
   visitor closes it. Presented as a dismissible corner card / mobile
   bottom sheet rather than a blocking full-screen interstitial, so it
   stays non-intrusive and avoids mobile interstitial penalties.
   Once an enquiry is sent, it stops appearing for the rest of the session.
   ═══════════════════════════════════════════════════════════════════════ */

import { clinic } from "./location-content.js";

/* ── Tuning: change these to adjust how often the popup appears ── */
const MAX_SHOWS = 3;            // appearances per browsing session
const FIRST_DELAY_MS = 5000;    // first appearance, after the page loads
const COOLDOWN_MS = 25000;      // quiet period after each dismissal
const SCROLL_TRIGGERS = [0.3, 0.65]; // scroll depth that re-opens it
const IDLE_FALLBACK_MS = 45000; // fallback for pages too short to scroll

const COUNT_KEY = "gad-wa-enquiry-shows";
const SENT_KEY = "gad-wa-enquiry-sent";
const LAST_KEY = "gad-wa-enquiry-last";

/* Paths where an enquiry popup would simply duplicate the page itself. */
const SKIP_PATHS = ["/appointment", "/contact"];

const SERVICES = [
  ["Orthopedic", "Orthopaedics / joint and bone care"],
  ["IVF", "IVF, fertility and gynaecology"],
];

/* sessionStorage can throw in private mode — every read falls back to a
   value that keeps the popup working rather than breaking the page. */
const readSession = (key, fallback) => {
  try {
    const value = sessionStorage.getItem(key);
    return value === null ? fallback : value;
  } catch {
    return fallback;
  }
};

const writeSession = (key, value) => {
  try {
    sessionStorage.setItem(key, String(value));
  } catch {
    /* Storage disabled — the popup still behaves correctly on this page. */
  }
};

const showCount = () => Number.parseInt(readSession(COUNT_KEY, "0"), 10) || 0;
const enquirySent = () => readSession(SENT_KEY, "0") === "1";
const lastShownAt = () => Number.parseInt(readSession(LAST_KEY, "0"), 10) || 0;
const markEnquirySent = () => writeSession(SENT_KEY, "1");
const recordShow = () => {
  writeSession(COUNT_KEY, showCount() + 1);
  writeSession(LAST_KEY, Date.now());
};

const normalisePhone = (value) => value.replace(/[^\d]/g, "").replace(/^0+/, "");

function validate(fields) {
  const errors = {};
  const name = fields.name.value.trim();
  const digits = normalisePhone(fields.phone.value);
  const service = fields.service.value;

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (!/^[\p{L}\s.'-]+$/u.test(name))
    errors.name = "Please use letters only.";

  if (!digits) errors.phone = "Please enter your phone number.";
  else if (digits.length === 12 && digits.startsWith("91")) {
    if (!/^[6-9]\d{9}$/.test(digits.slice(2)))
      errors.phone = "Enter a valid 10-digit mobile number.";
  } else if (!/^[6-9]\d{9}$/.test(digits))
    errors.phone = "Enter a valid 10-digit mobile number.";

  if (!service) errors.service = "Please choose a service.";
  return errors;
}

function buildMarkup() {
  const wrapper = document.createElement("div");
  wrapper.className = "wa-popup";
  wrapper.setAttribute("role", "dialog");
  wrapper.setAttribute("aria-modal", "false");
  wrapper.setAttribute("aria-labelledby", "wa-popup-title");
  wrapper.hidden = true;
  wrapper.innerHTML = `
    <div class="wa-popup-card">
      <button class="wa-popup-close" type="button" aria-label="Close enquiry form">&times;</button>
      <div class="wa-popup-head">
        <span class="wa-popup-badge" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" focusable="false" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.04c-.24.68-1.4 1.3-1.95 1.35-.5.05-1.13.07-1.82-.11-.42-.11-.96-.29-1.65-.59-2.9-1.25-4.8-4.17-4.94-4.37-.15-.2-1.19-1.58-1.19-3.02 0-1.43.75-2.14 1.02-2.43.27-.29.58-.37.78-.37.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38Z"/></svg>
        </span>
        <div>
          <p class="wa-popup-eyebrow">GAD ADVANCED CLINICS</p>
          <h2 id="wa-popup-title">Talk to the clinic on WhatsApp</h2>
        </div>
      </div>
      <p class="wa-popup-copy">Share three quick details and we will continue the conversation on WhatsApp. Please do not include sensitive medical information.</p>
      <form class="wa-popup-form" novalidate>
        <div class="wa-popup-field">
          <label for="wa-name">Your name</label>
          <input id="wa-name" name="name" type="text" autocomplete="name" placeholder="Full name" aria-describedby="wa-name-error" required>
          <small class="wa-popup-error" id="wa-name-error" role="alert"></small>
        </div>
        <div class="wa-popup-field">
          <label for="wa-phone">Phone number</label>
          <input id="wa-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" maxlength="15" placeholder="10-digit mobile number" aria-describedby="wa-phone-error" required>
          <small class="wa-popup-error" id="wa-phone-error" role="alert"></small>
        </div>
        <div class="wa-popup-field">
          <label for="wa-service">Treatment you are enquiring about</label>
          <select id="wa-service" name="service" aria-describedby="wa-service-error" required>
            <option value="">Choose a service</option>
            ${SERVICES.map(([value, label]) => `<option value="${value}">${label}</option>`).join("")}
          </select>
          <small class="wa-popup-error" id="wa-service-error" role="alert"></small>
        </div>
        <button class="wa-popup-submit" type="submit">
          <svg viewBox="0 0 24 24" width="18" height="18" focusable="false" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.04c-.24.68-1.4 1.3-1.95 1.35-.5.05-1.13.07-1.82-.11-.42-.11-.96-.29-1.65-.59-2.9-1.25-4.8-4.17-4.94-4.37-.15-.2-1.19-1.58-1.19-3.02 0-1.43.75-2.14 1.02-2.43.27-.29.58-.37.78-.37.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.15.48.22.56.34.07.12.07.7-.17 1.38Z"/></svg>
          Send enquiry on WhatsApp
        </button>
        <p class="wa-popup-note">Or call <a href="${clinic.phoneHref}">${clinic.phone}</a> · Janakpuri and Rajouri Garden</p>
      </form>
      <div class="wa-popup-success" role="status" hidden>
        <strong>WhatsApp is opening.</strong>
        <span>If it did not open, <a class="wa-popup-fallback" href="#" target="_blank" rel="noopener noreferrer">tap here to continue</a>.</span>
      </div>
    </div>`;
  return wrapper;
}

export function initWhatsAppPopup() {
  if (typeof document === "undefined") return () => {};
  const currentPath = window.location.pathname.replace(/\/$/, "");
  if (SKIP_PATHS.includes(currentPath)) return () => {};
  if (enquirySent() || showCount() >= MAX_SHOWS) return () => {};
  if (document.querySelector(".wa-popup")) return () => {};

  const popup = buildMarkup();
  document.body.append(popup);

  const form = popup.querySelector(".wa-popup-form");
  const success = popup.querySelector(".wa-popup-success");
  const fallbackLink = popup.querySelector(".wa-popup-fallback");
  const closeButton = popup.querySelector(".wa-popup-close");
  const fields = {
    name: popup.querySelector("#wa-name"),
    phone: popup.querySelector("#wa-phone"),
    service: popup.querySelector("#wa-service"),
  };
  const errorNodes = {
    name: popup.querySelector("#wa-name-error"),
    phone: popup.querySelector("#wa-phone-error"),
    service: popup.querySelector("#wa-service-error"),
  };

  let showTimer = 0;
  let closeTimer = 0;
  let isOpen = false;
  const firedTriggers = new Set();

  const paintErrors = (errors) => {
    Object.keys(fields).forEach((key) => {
      const message = errors[key] || "";
      errorNodes[key].textContent = message;
      fields[key].setAttribute("aria-invalid", message ? "true" : "false");
      fields[key].classList.toggle("has-error", Boolean(message));
    });
  };

  const closePopup = () => {
    isOpen = false;
    popup.classList.remove("is-open");
    writeSession(LAST_KEY, Date.now());
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      popup.hidden = true;
    }, 240);
    scheduleIdleFallback();
  };

  /* Every appearance after the first has to clear three gates: the
     session cap, the cooldown since the last dismissal, and not already
     being on screen. */
  const canShow = () =>
    !isOpen &&
    !enquirySent() &&
    showCount() < MAX_SHOWS &&
    Date.now() - lastShownAt() >= COOLDOWN_MS;

  const openPopup = () => {
    if (isOpen || enquirySent() || showCount() >= MAX_SHOWS) return;
    window.clearTimeout(showTimer);
    isOpen = true;
    popup.hidden = false;
    recordShow();
    window.requestAnimationFrame(() => popup.classList.add("is-open"));
  };

  /* Pages shorter than the viewport never fire a scroll trigger, so they
     fall back to a timer instead. */
  function scheduleIdleFallback() {
    window.clearTimeout(showTimer);
    if (enquirySent() || showCount() >= MAX_SHOWS) return;
    showTimer = window.setTimeout(() => {
      if (canShow()) openPopup();
    }, IDLE_FALLBACK_MS);
  }

  const scrollDepth = () => {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    return scrollable > 120 ? window.scrollY / scrollable : 0;
  };

  let scrollFrame = 0;
  const onScroll = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      scrollFrame = 0;
      const depth = scrollDepth();
      const trigger = SCROLL_TRIGGERS.find(
        (threshold) => depth >= threshold && !firedTriggers.has(threshold),
      );
      if (trigger === undefined) return;
      firedTriggers.add(trigger);
      if (canShow()) openPopup();
    });
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const errors = validate(fields);
    paintErrors(errors);
    const firstError = Object.keys(fields).find((key) => errors[key]);
    if (firstError) {
      fields[firstError].focus();
      return;
    }

    const name = fields.name.value.trim().replace(/\s+/g, " ");
    const digits = normalisePhone(fields.phone.value);
    const phone = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
    const service = fields.service.value;
    const serviceLabel =
      service === "IVF" ? "IVF / Fertility & Gynaecology" : "Orthopaedics";

    const message =
      `Hello GAD Advanced Clinics, I would like to book a consultation.\n\n` +
      `Name: ${name}\n` +
      `Phone: +91 ${phone}\n` +
      `Treatment: ${serviceLabel}\n\n` +
      `Please let me know the available appointment timings.`;
    const url = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(message)}`;

    if (fallbackLink) fallbackLink.href = url;
    markEnquirySent();
    window.open(url, "_blank", "noopener,noreferrer");
    form.hidden = true;
    success.hidden = false;
    closeTimer = window.setTimeout(closePopup, 6000);
  };

  const onInput = (event) => {
    const key = event.target.name;
    if (!key || !errorNodes[key] || !errorNodes[key].textContent) return;
    errorNodes[key].textContent = "";
    event.target.setAttribute("aria-invalid", "false");
    event.target.classList.remove("has-error");
  };

  const onKeydown = (event) => {
    if (event.key === "Escape" && !popup.hidden) closePopup();
  };

  closeButton.addEventListener("click", closePopup);
  form.addEventListener("submit", onSubmit);
  form.addEventListener("input", onInput);
  form.addEventListener("change", onInput);
  document.addEventListener("keydown", onKeydown);

  window.addEventListener("scroll", onScroll, { passive: true });

  /* First appearance of the session runs on the short timer. On later
     pages the visitor has already seen it once, so scrolling (or the
     idle fallback) brings it back instead. */
  const startTimer = () => {
    if (showCount() === 0) {
      showTimer = window.setTimeout(() => {
        if (canShow()) openPopup();
      }, FIRST_DELAY_MS);
    } else {
      scheduleIdleFallback();
    }
    onScroll();
  };
  if (document.readyState === "complete") startTimer();
  else window.addEventListener("load", startTimer, { once: true });

  return () => {
    window.clearTimeout(showTimer);
    window.clearTimeout(closeTimer);
    if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    window.removeEventListener("load", startTimer);
    window.removeEventListener("scroll", onScroll);
    closeButton.removeEventListener("click", closePopup);
    form.removeEventListener("submit", onSubmit);
    form.removeEventListener("input", onInput);
    form.removeEventListener("change", onInput);
    document.removeEventListener("keydown", onKeydown);
    popup.remove();
  };
}
