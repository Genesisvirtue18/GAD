import React from "react";

function homeMarkup({ header, footer }) {
  const orthoServices = [
    "Robotic Joint Replacement", "Knee Replacement", "Hip Replacement",
    "Fracture Management", "Joint Pain Relief", "Arthroscopy", "Orthopedic Consultation",
  ];
  const ivfServices = [
    "IVF Treatment", "IUI Treatment", "Infertility Care",
    "Fertility Evaluation", "Pregnancy Care", "Women’s Health",
  ];
  const serviceStrip = (type, title, items) => `<div class="dh-service-strip dh-service-strip-${type}" role="group" aria-label="${title}">
    <div class="dh-service-strip-viewport"><div class="dh-service-strip-track" data-scroll-strip="${type}">
      <div class="dh-service-strip-marquee">
        ${[0, 1, 2, 3].map(() => `<div class="dh-service-strip-group" aria-hidden="true">${items.map((item) => `<span>${item}<i aria-hidden="true"></i></span>`).join("")}</div>`).join("")}
      </div>
    </div></div>
    <ul class="dh-service-strip-sr-only">${items.map((item) => `<li>${item}</li>`).join("")}</ul>
  </div>`;
  return `${header()}<main>

    <section class="dh-hero dh-hero-cinematic reveal" data-slide="orthopedics">
      <div class="dh-hero-bg" aria-hidden="true">
        <video id="heroVideo" class="dh-hero-media" muted playsinline preload="none" poster="/ortho-hero-frame0.webp" tabindex="-1">
          <source id="heroVideoSourceMobile" src="/ortho-hero-mobile.mp4" type="video/mp4" media="(max-width: 760px)">
          <source id="heroVideoSource" src="/ortho-hero.mp4" type="video/mp4">
        </video>
        <span class="dh-hero-scrim"></span>
      </div>
      <div class="dh-hero-inner">
        <div class="dh-hero-content">
          <div class="dh-hero-pill" id="heroPill"><span class="dh-hero-pill-icon"><img id="heroTagLogo" src="/joint-replacement-logo.png" alt="" width="250" height="242" loading="lazy" decoding="async"></span><span id="heroTag">ORTHOPEDIC CARE</span></div>
          <h1 id="heroTitle"><span class="dh-hero-title-lead" id="heroTitleLead">Thoughtful care.</span><span class="dh-hero-title-accent" id="heroTitleAccent">A stronger next step.</span></h1>
          <p class="dh-hero-desc" id="heroText">Orthopedic consultations for joint, bone and mobility concerns, with care guided by Dr. Parvinder Singh Arora.</p>
          <div class="dh-hero-actions">
            <a class="dh-pill-cta" id="heroCta" href="/appointment/"><span id="heroCtaLabel">Book an appointment</span><span data-react-icon="arrow-right"></span></a>
            <a class="dh-pill-cta dh-pill-cta-ghost" href="/treatments/">Explore treatments <span data-react-icon="arrow-right"></span></a>
          </div>
          <p class="dh-hero-meta">
            <span class="dh-hero-meta-place"><span data-react-icon="pin"></span><span id="heroLocation">Janakpuri &middot; Rajouri&nbsp;Garden</span></span>
            <span class="dh-hero-meta-doc"><span id="heroDoctorName">Dr. Parvinder Singh Arora</span><span id="heroDoctorSpecialty">Orthopaedics</span></span>
          </p>
        </div>
        <div class="dh-hero-controls" aria-label="Homepage feature slides">
          <span class="dh-slide-count"><span id="heroSlideNumber">01</span> / 02</span>
          <button class="dh-arrow" id="prev" type="button" aria-label="Previous feature"><span data-react-icon="chevron-left"></span></button>
          <button class="dh-arrow dh-arrow-next" id="next" type="button" aria-label="Next feature"><span data-react-icon="chevron-right"></span></button>
        </div>
      </div>
    </section>

    <section class="dh-service-strips" aria-label="GAD Clinic services">
      ${serviceStrip("ortho", "Orthopaedic care", orthoServices)}
      ${serviceStrip("ivf", "IVF &amp; fertility care", ivfServices)}
    </section>

    <section class="dh-care-journey" aria-labelledby="dh-care-journey-title">
      <div class="wrap">
        <div class="dh-care-journey-heading reveal">
          <span class="eyebrow">NEW PATIENTS</span>
          <h2 id="dh-care-journey-title">Your Care Journey, Step by Step</h2>
          <p>A clear, comfortable approach to understanding your needs and planning the right care.</p>
          <div class="dh-care-journey-actions">
            <a class="dh-pill-cta" href="/appointment/">Book your first visit <span data-react-icon="arrow-right"></span></a>
          </div>
        </div>
        <ol class="dh-care-journey-steps">
          <li class="dh-care-journey-step reveal"><span class="dh-care-journey-number">01</span><span class="dh-care-journey-rule" aria-hidden="true"></span><div><h3>Consultation &amp; Understanding</h3><p>Understand your concerns, medical history, and expectations.</p></div></li>
          <li class="dh-care-journey-step reveal"><span class="dh-care-journey-number">02</span><span class="dh-care-journey-rule" aria-hidden="true"></span><div><h3>Evaluation &amp; Personalised Plan</h3><p>Your specialist evaluates your needs and discusses an appropriate care plan.</p></div></li>
          <li class="dh-care-journey-step reveal"><span class="dh-care-journey-number">03</span><span class="dh-care-journey-rule" aria-hidden="true"></span><div><h3>Treatment &amp; Ongoing Care</h3><p>Begin the recommended care with guidance and follow-up from the clinical team.</p></div></li>
        </ol>
      </div>
    </section>


    <section class="dh-proof" id="care" aria-label="Care at GAD Clinics"><div class="wrap dh-proof-grid">
      <div class="reveal"><span class="dh-proof-icon" data-react-icon="care-specialist"></span><span><b>Specialist-led care</b><small>Consultations with experienced clinicians</small></span></div>
      <div class="reveal"><span class="dh-proof-icon" data-react-icon="care-teams"></span><span><b>Two care teams</b><small>Orthopaedics and IVF &amp; gynaecology</small></span></div>
      <div class="reveal"><span class="dh-proof-icon" data-react-icon="care-location"></span><span><b>Two clinic locations</b><small>Janakpuri and Rajouri Garden, Delhi</small></span></div>
      <div class="reveal"><span class="dh-proof-icon" data-react-icon="care-clarity"></span><span><b>Care with clarity</b><small>Understand options and next steps</small></span></div>
    </div></section>


    <section class="dh-doctors reveal" id="doctors"><div class="wrap">
      <div class="dh-section-head dh-doctors-head"><div><span class="eyebrow">OUR DOCTORS</span><h2>Meet our expert specialists</h2><p>Dedicated specialists bringing years of clinical experience to Janakpuri and Rajouri Garden.</p></div><a class="dh-link" href="/doctors/">Meet the full team <span data-react-icon="arrow-right"></span></a></div>
      <div class="dh-doctor-grid">
        <article class="dh-doctor-card reveal">
          <img class="dh-doctor-portrait" src="/doctor1.webp" alt="Dr. Parvinder Singh Arora" loading="lazy" width="862" height="1006">
          <div class="dh-doctor-copy">
            <span class="eyebrow">ORTHOPAEDICS &amp; JOINT REPLACEMENT</span>
            <h3>Dr. Parvinder Singh Arora</h3>
            <p>Orthopaedic surgeon focused on joint replacement, arthroscopy and mobility care.</p>
            <a class="dh-link" href="/doctors/dr-parvinder-singh-arora/">View profile <span data-react-icon="arrow-right"></span></a>
            <a class="dh-pill-cta dh-pill-cta-sm" href="/appointment/">Book consultation <span data-react-icon="arrow-right"></span></a>
          </div>
        </article>
        <article class="dh-doctor-card dh-doctor-card-rose reveal">
          <img class="dh-doctor-portrait" src="/dr-simrandeep-kaur.webp" alt="Dr. Simrandeep Kaur" loading="lazy" width="1158" height="1162">
          <div class="dh-doctor-copy">
            <span class="eyebrow">IVF &amp; REPRODUCTIVE MEDICINE</span>
            <h3>Dr. Simrandeep Kaur</h3>
            <p>Consultant in infertility, IVF and endoscopic surgery, with an individualised approach to care.</p>
            <a class="dh-link" href="/doctors/dr-simrandeep-kaur/">View profile <span data-react-icon="arrow-right"></span></a>
            <a class="dh-pill-cta dh-pill-cta-rose dh-pill-cta-sm" href="/appointment/">Book consultation <span data-react-icon="arrow-right"></span></a>
          </div>
        </article>
      </div>
    </div></section>


    <section class="dh-specialties reveal" id="specialities"><div class="wrap">
      <div class="dh-section-head"><div><span class="eyebrow">OUR SERVICES</span><h2>Comprehensive care across<br>two crucial disciplines</h2><p>Expert treatment, advanced technology and personalised care — all under one roof.</p></div></div>
      <div class="dh-specialty-cards">
        <article class="dh-specialty-card reveal">
          <div class="dh-specialty-card-head"><img src="/joint-replacement-logo.png" alt="" width="250" height="242" loading="lazy" decoding="async"><span>ORTHOPAEDIC CARE</span></div>
          <img class="dh-specialty-card-img" src="/service-orthopaedics.jpg" alt="Knee joint replacement implant" loading="lazy" width="1083" height="1084">
          <div class="dh-specialty-card-body">
            <h3>Orthopaedics &amp; Joint Surgery</h3>
            <p>Led by Dr. Parvinder Singh Arora. Focused on joint care, mobility and orthopaedic treatment planning.</p>
            <ul><li>Joint Replacement</li><li>Sports Injury Treatment</li><li>Spine Care &amp; More</li></ul>
            <div class="dh-specialty-card-actions">
              <a class="dh-pill-cta" href="/specialities/orthopedics/"><span class="cta-wide">Explore orthopaedic care</span><span class="cta-narrow">Orthopaedic care</span> <span data-react-icon="arrow-right"></span></a>
              <a class="dh-link" href="/doctors/dr-parvinder-singh-arora/"><span class="cta-wide">View Dr. Parvinder's profile</span><span class="cta-narrow">View profile</span></a>
            </div>
          </div>
        </article>
        <article class="dh-specialty-card dh-specialty-card-rose reveal">
          <div class="dh-specialty-card-head"><img src="/LittleSteps%20IVF%20Logo.png" alt="" width="2048" height="768" loading="lazy" decoding="async"><span>IVF &amp; WOMEN'S HEALTH</span></div>
          <img class="dh-specialty-card-img" src="/service-ivf.jpg" alt="Newborn baby held gently in a parent's hands" loading="lazy" width="935" height="1400">
          <div class="dh-specialty-card-body">
            <h3>IVF &amp; Women's Health</h3>
            <p>Led by Dr. Simrandeep Kaur. Fertility assessment, IVF consultations and women's health care.</p>
            <ul><li>IVF &amp; Fertility Care</li><li>Gynaecological Care</li><li>Pregnancy Care &amp; More</li></ul>
            <div class="dh-specialty-card-actions">
              <a class="dh-pill-cta dh-pill-cta-rose" href="/specialities/ivf-gynaecology/"><span class="cta-wide">Explore IVF and gynaecology</span><span class="cta-narrow">IVF &amp; gynaecology</span> <span data-react-icon="arrow-right"></span></a>
              <a class="dh-link" href="/doctors/dr-simrandeep-kaur/"><span class="cta-wide">View Dr. Simrandeep's profile</span><span class="cta-narrow">View profile</span></a>
            </div>
          </div>
        </article>
      </div>
    </div></section>

    <section class="dh-treatments reveal" id="treatments"><div class="wrap">
      <div class="dh-section-head"><div><span class="eyebrow">TREATMENTS &amp; SERVICES</span><h2>Advanced care for better living.</h2><p>Explore the services offered by our orthopaedic and IVF &amp; gynaecology teams.</p></div>
      <div class="dh-treatment-filters" role="group" aria-label="Filter treatments"><button class="is-active" type="button" data-treatment-filter="all" aria-pressed="true">All</button><button type="button" data-treatment-filter="ortho" aria-pressed="false">Orthopaedics</button><button type="button" data-treatment-filter="ivf" aria-pressed="false">IVF</button></div></div>
      <div class="dh-treatment-grid">
        <a data-treatment-card data-treatment-category="ortho" href="/treatments/orthopaedics/knee-replacement/janakpuri/" class="reveal"><img src="https://img.magnific.com/premium-photo/knee-osteoarthritis-doctor-showing-model-knee-joint-orthopedic_622428-10536.jpg?semt=ais_hybrid&w=740&q=80" alt="Orthopaedic clinician assessing a patient's knee" loading="lazy"><span><small>ORTHOPAEDICS</small><b>Joint replacement</b><span>Knee and hip replacement consultations, assessment and care planning.</span><em>Learn more <i data-react-icon="arrow-right"></i></em></span></a>
        <a data-treatment-card data-treatment-category="ivf" href="/treatments/ivf/ivf-treatment/janakpuri/" class="reveal"><img src="https://dralaindaher.com/wp-content/uploads/2026/03/4.jpg" alt="Fertility specialist at GAD Clinics" loading="lazy"><span><small>FERTILITY</small><b>IVF &amp; ICSI protocol</b><span>Consultation and guidance through available fertility care options.</span><em>Learn more <i data-react-icon="arrow-right"></i></em></span></a>
        <a data-treatment-card data-treatment-category="ivf" href="/treatments/ivf/infertility-care/janakpuri/" class="reveal"><img src="https://media.istockphoto.com/id/1337466751/photo/doctor-hands-shows-the-embryo-of-a-child.jpg?s=612x612&w=0&k=20&c=6MhNLN538MSSVGTg9nsqXOdLoVBziCEwFaRNHvB1Jp8=" alt="Fertility consultation at GAD Clinics" loading="lazy"><span><small>REPRODUCTIVE HEALTH</small><b>Infertility care</b><span>Evaluation and a discussion of possible next steps with a specialist.</span><em>Learn more <i data-react-icon="arrow-right"></i></em></span></a>
        <a data-treatment-card data-treatment-category="ivf" href="/treatments/ivf/pregnancy-care/janakpuri/" class="reveal"><img src="/pregnancy-care.webp" alt="Pregnancy care at GAD Clinics" width="1200" height="750" loading="lazy" decoding="async"><span><small>GYNAECOLOGY</small><b>Pregnancy care</b><span>Gynaecology consultations and care through pregnancy.</span><em>Learn more <i data-react-icon="arrow-right"></i></em></span></a>
      </div>
    </div></section>

    <section class="dh-about reveal" id="about"><div class="wrap dh-about-grid">
      <div class="dh-about-visual"><img src="/dr.jpeg" alt="Dr. Parvinder Singh Arora and Dr. Simrandeep Kaur at GAD Clinics" loading="lazy" width="1280" height="956"></div>
      <div class="dh-about-copy">
        <span class="eyebrow">ABOUT GAD CLINICS</span>
        <h2>Healing with expertise &amp; care.<br>Two specialties, <em>one unified focus.</em></h2>
        <p class="dh-about-lead">GAD Advanced Ortho Gynae &amp; Infertility Clinics brings orthopaedic care and reproductive medicine to Janakpuri and Rajouri Garden, Delhi.</p>
        <p>Founded by Dr. Parvinder Singh Arora and Dr. Simrandeep Kaur, our clinic makes space for thoughtful consultations, careful assessment and clear conversations about the care options available to you.</p>
        <div class="dh-about-stats">
          <div><b>02</b><span>Specialist care teams</span></div>
          <div><b>02</b><span>Clinic locations</span></div>
          <div><b>Care</b><span>Planned around you</span></div>
        </div>
        <a class="dh-link" href="/about/">Discover our clinical philosophy <span data-react-icon="arrow-right"></span></a>
      </div>
    </div></section>


    <section class="dh-trust reveal" id="trust"><div class="wrap dh-trust-grid">
      <div class="dh-trust-panel">
        <span class="eyebrow">WHY CHOOSE GAD CLINICS</span>
        <h2>Your trust. Our commitment.</h2>
        <p>From joint and mobility concerns to fertility, pregnancy and women's health, our specialist teams help you find the right conversation with dignity and care.</p>
        <div class="dh-trust-stats">
          <div><b>02</b><small>Specialist care teams</small></div>
          <div><b>02</b><small>Clinic locations</small></div>
          <div><b>4.9&#9733;</b><small>Patient rating</small></div>
          <div><b>15+</b><small>Years of experience</small></div>
        </div>
        <a class="dh-link" href="/specialities/">Explore care areas <span data-react-icon="arrow-right"></span></a>
        <a class="dh-link" href="/contact/">Speak with the clinic <span data-react-icon="arrow-right"></span></a>
      </div>
      <div class="dh-testimonial-panel">
        <div class="dh-testimonial-head"><div><span class="eyebrow">PATIENT TESTIMONIALS</span><h2>What our patients say.</h2></div><a class="dh-link" href="/reviews/">Patient reviews <span data-react-icon="arrow-right"></span></a></div>
        <div class="dh-quote-carousel" data-home-carousel role="region" aria-label="Patient reviews">
          <div class="dh-quote-track" data-home-carousel-track tabindex="0" aria-label="Patient review slides">
            <article class="dh-quote reveal">
              <div class="review-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <blockquote>&ldquo;Dr. Parvinder Singh Arora is knowledgeable and diagnosed my condition accurately. He took the time to listen to my concerns, explained everything thoroughly, and made sure I was comfortable with the treatment plan.&rdquo;</blockquote>
              <b>Suraj Prajapati <span>Knee arthroplasty patient &middot; 5/5</span></b>
            </article>
            <article class="dh-quote dh-quote-secondary reveal">
              <div class="review-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <blockquote>&ldquo;I&rsquo;m grateful to Dr. Simrandeep for guiding me smoothly through my pregnancy journey. Her expertise and compassionate care ensured all my doubts were addressed, especially during the early, anxious phases.&rdquo;</blockquote>
              <b>Ankita Kashyap <span>Fertility care patient &middot; 5/5</span></b>
            </article>
          </div>
          <div class="dh-carousel-dots" role="group" aria-label="Choose a patient review">
            <button class="dh-carousel-dot is-active" type="button" data-home-carousel-dot aria-label="Show patient review 1" aria-pressed="true"></button>
            <button class="dh-carousel-dot" type="button" data-home-carousel-dot aria-label="Show patient review 2" aria-pressed="false"></button>
          </div>
        </div>
        <p class="dh-disclaimer">Patient experiences are individual and reflect personal care outcomes.</p>
      </div>
    </div></section>


    <section class="dh-gallery reveal"><div class="wrap">
      <div class="dh-section-head"><div><span class="eyebrow">A LOOK INSIDE GAD CLINICS</span><h2>Designed around your care.</h2><p>A welcoming place for clear conversations and specialist consultations.</p></div><a class="dh-link" href="/contact/">Plan your visit <span data-react-icon="arrow-right"></span></a></div>
      <div class="dh-gallery-carousel" data-home-carousel role="region" aria-label="GAD Clinics photo gallery">
        <div class="dh-gallery-grid" data-home-carousel-track tabindex="0" aria-label="Clinic photos">
          <figure class="reveal"><img src="https://www.drkmh.com/blogs/wp-content/uploads/2021/04/Blog-39-FertilityFAQ.jpg" alt="Care at GAD Clinics" loading="lazy"><figcaption>Care for every step forward</figcaption></figure>
          <figure class="reveal"><img src="/knee-assessment.webp" alt="Orthopaedic consultation" loading="lazy" width="1500" height="1000"><figcaption>Orthopaedic consultations</figcaption></figure>
          <figure class="reveal"><img src="https://lavanyafertility.com/wp-content/uploads/2026/06/best-fertility-hospital-in-tirupati-lavanya-fertility.webp" alt="Fertility specialist at GAD Clinics" loading="lazy"><figcaption>Fertility and women's health</figcaption></figure>
        </div>
        <div class="dh-carousel-dots" role="group" aria-label="Choose a clinic photo">
          <button class="dh-carousel-dot is-active" type="button" data-home-carousel-dot aria-label="Show clinic photo 1" aria-pressed="true"></button>
          <button class="dh-carousel-dot" type="button" data-home-carousel-dot aria-label="Show clinic photo 2" aria-pressed="false"></button>
          <button class="dh-carousel-dot" type="button" data-home-carousel-dot aria-label="Show clinic photo 3" aria-pressed="false"></button>
        </div>
      </div>
    </div></section>


    <section class="dh-faq reveal"><div class="wrap dh-faq-layout">
      <div><span class="eyebrow">GOOD TO KNOW</span><h2>Questions, answered.</h2><p>Our clinic team can help direct your enquiry to the right specialist.</p><a class="dh-link" href="/contact/">Get in touch <span data-react-icon="arrow-right"></span></a></div>
      <div class="faq">
        <details><summary>What services are available at GAD Clinics?<span class="faq-toggle-icon"><span data-react-icon="plus" class="faq-plus"></span><span data-react-icon="minus" class="faq-minus"></span></span></summary><p>Orthopaedic consultations and joint care, alongside IVF, fertility, gynaecology and pregnancy care in Janakpuri and Rajouri Garden.</p></details>
        <details><summary>How do I choose a specialist?<span class="faq-toggle-icon"><span data-react-icon="plus" class="faq-plus"></span><span data-react-icon="minus" class="faq-minus"></span></span></summary><p>Select Orthopaedics or IVF &amp; Gynaecology in the appointment request. You may also choose a preferred doctor.</p></details>
        <details><summary>Can I request a particular appointment date?<span class="faq-toggle-icon"><span data-react-icon="plus" class="faq-plus"></span><span data-react-icon="minus" class="faq-minus"></span></span></summary><p>Yes. Share your preferred date in the request form. The clinic will contact you to confirm availability.</p></details>
        <details><summary>Does submitting the form confirm my appointment?<span class="faq-toggle-icon"><span data-react-icon="plus" class="faq-plus"></span><span data-react-icon="minus" class="faq-minus"></span></span></summary><p>No. This form submits a request. The clinic must contact you to confirm the appointment.</p></details>
      </div>
    </div></section>


    <section class="dh-booking reveal"><div class="wrap dh-booking-panel">
      <div class="dh-booking-intro">
        <span class="eyebrow">APPOINTMENT REQUEST</span>
        <h2>Let&rsquo;s talk about your care.</h2>
        <p>Share your details and our clinic team will contact you to confirm appointment availability with the right specialist.</p>
        <div class="dh-booking-contact">
          <a href="tel:+919871189004"><span data-react-icon="phone"></span> +91 98711 89004</a>
          <a href="tel:+917827589004"><span data-react-icon="phone"></span> +91 78275 89004</a>
          <span><span data-react-icon="location"></span> Janakpuri and Rajouri Garden, Delhi</span>
        </div>
        <div class="dh-booking-notice"><b>What happens next?</b><span>Submitting this form sends a request. The clinic will call you to confirm a suitable appointment time.</span></div>
      </div>
      <form class="dh-booking-form form" id="bookingForm">
        <input class="form-honeypot" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
        <label>Patient name *<input required name="name" autocomplete="name" placeholder="Your full name"></label>
        <label>Phone number *<input required name="phone" type="tel" autocomplete="tel" placeholder="+91"></label>
        <label>Specialty *<select required name="specialty"><option value="">Choose specialty</option><option>Orthopedics</option><option>IVF &amp; Gynaecology</option></select></label>
        <label>Preferred doctor<select name="doctor"><option value="">Any available specialist</option><option>Dr. Parvinder Singh Arora</option><option>Dr. Simrandeep Kaur</option></select></label>
        <label>Preferred date<input name="date" type="date" aria-label="Preferred appointment date"></label>
        <label>Email (optional)<input name="email" type="email" autocomplete="email" placeholder="you@example.com"></label>
        <label class="dh-booking-message">Brief symptoms or query<textarea name="message" placeholder="How can our team help? (optional)"></textarea></label>
        <button class="dh-pill-cta" type="submit">Request consultation <span data-react-icon="arrow-out"></span></button>
        <p class="form-note">Please avoid sharing sensitive medical information. The clinic will contact you to confirm your request.</p>
        <div class="form-success" role="status"></div>
      </form>
    </div>

    <div class="wrap dh-visit-grid">
      <article class="dh-visit-card reveal"><span class="eyebrow">CLINIC 01</span><h3>Janakpuri, West Delhi</h3><p>C5A 321 A, Janak Puri, New Delhi</p><div><b>Clinic hours</b><span>Mon&ndash;Sat 9 AM&ndash;9 PM &middot; Sun 10 AM&ndash;1 PM</span></div><a class="dh-link" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&amp;query=C5A+321+A+Janak+Puri+New+Delhi">Get directions <span data-react-icon="arrow-right"></span></a></article>
      <article class="dh-visit-card reveal"><span class="eyebrow">CLINIC 02</span><h3>Rajouri Garden</h3><p>E 22 A, Rajouri Garden, New Delhi 110027</p><div><b>Clinic hours</b><span>11 AM&ndash;1 PM</span></div><a class="dh-link" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&amp;query=E+22+A+Rajouri+Garden+New+Delhi+110027">Get directions <span data-react-icon="arrow-right"></span></a></article>
    </div>
    </section>

  </main>${footer()}`;
}

export default function Home({ header, footer, renderMarkup }) {
  return <>{renderMarkup(homeMarkup({ header, footer }))}</>;
}
