/* ═══════════════════════════════════════════════════════════════════════
   GAD CLINICS — Nearby location page content
   Data-only module. Each area carries its own SEO metadata, copy,
   landmarks, travel notes and FAQs so no two pages repeat each other.
   ═══════════════════════════════════════════════════════════════════════ */

/* Both consulting locations. Each area below names the clinic it is
   nearest to, so every page carries the right address, hours and map. */
export const clinics = {
  janakpuri: {
    key: "janakpuri",
    label: "Janakpuri",
    name: "GAD Advanced Ortho Gynae and Infertility Clinics",
    shortName: "GAD Advanced Clinics, Janakpuri",
    address: "C5A 321 A, Janak Puri, New Delhi",
    streetAddress: "C5A 321 A, Janak Puri",
    locality: "Janakpuri",
    region: "Delhi",
    postalCode: "110058",
    country: "IN",
    phone: "+91 98711 89004",
    phoneAlt: "+91 78275 89004",
    phoneHref: "tel:+919871189004",
    email: "prvndr4@gmail.com",
    whatsapp: "919871189004",
    hours: "Mon to Sat 9 AM to 9 PM, Sunday 10 AM to 1 PM",
    hoursShort: "Mon to Sat 9 AM to 9 PM",
    /* Full-day clinic — both specialities consult here. */
    openingHours: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "21:00",
      },
      { days: ["Sunday"], opens: "10:00", closes: "13:00" },
    ],
    geo: { lat: 28.6157324, lng: 77.0963661 },
    maps: {
      place:
        "https://www.google.com/maps/place/C5A+321+Janakpuri/@28.6157324,77.0963661,17z/",
      search:
        "https://www.google.com/maps/search/?api=1&query=C5A+321+A+Janak+Puri+New+Delhi",
      embed:
        "https://maps.google.com/maps?q=C5A%20321%20A%20Janak%20Puri%20New%20Delhi&t=&z=15&ie=UTF8&iwloc=&output=embed",
    },
  },

  "rajouri-garden": {
    key: "rajouri-garden",
    label: "Rajouri Garden",
    name: "GAD Advanced Ortho Gynae and Infertility Clinics",
    shortName: "GAD Advanced Clinics, Rajouri Garden",
    address: "E 22, G1-A, Block G, Rajouri Garden, New Delhi",
    streetAddress: "E 22, G1-A, Block G, Rajouri Garden",
    locality: "Rajouri Garden",
    region: "Delhi",
    postalCode: "110027",
    country: "IN",
    phone: "+91 98711 89004",
    phoneAlt: "+91 78275 89004",
    phoneHref: "tel:+919871189004",
    email: "prvndr4@gmail.com",
    whatsapp: "919871189004",
    hours: "11 AM to 1 PM — please confirm the day when you book",
    hoursShort: "11 AM to 1 PM",
    /* NOTE: the site lists Rajouri Garden hours as 11 AM to 1 PM without
       naming days. Mon to Sat is assumed here — correct this one block if
       the clinic consults on different days. */
    openingHours: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "11:00",
        closes: "13:00",
      },
    ],
    /* No verified coordinates for this address yet — add them from the
       Google Business Profile and they will flow into the schema. */
    geo: null,
    maps: {
      place:
        "https://www.google.com/maps/search/?api=1&query=E+22+A+Rajouri+Garden+New+Delhi+110027",
      search:
        "https://www.google.com/maps/search/?api=1&query=E+22+A+Rajouri+Garden+New+Delhi+110027",
      embed:
        "https://maps.google.com/maps?q=E%2022%20A%20Rajouri%20Garden%20New%20Delhi%20110027&t=&z=15&ie=UTF8&iwloc=&output=embed",
    },
  },
};

/* Shared across both locations. */
export const site = "https://gadadvancedorthogynaeandinfertilityclinics.in";

/* Primary location — kept as the default export used by the popup. */
export const clinic = { ...clinics.janakpuri, site };

/* Treatment slugs surfaced on every location page, grouped by specialty.
   Labels and hrefs are resolved from App.jsx so nothing is duplicated here. */
export const locationServiceGroups = [
  {
    key: "ortho",
    label: "ORTHOPAEDIC CARE",
    heading: "Orthopaedic consultations",
    doctor: "parvinder",
    doctorUrl: "/doctors/dr-parvinder-singh-arora/",
    landing: "/treatments/orthopaedics/",
    slugs: [
      "robotic-joint-replacement",
      "knee-replacement",
      "hip-replacement",
      "fracture-management",
      "joint-pain-relief",
      "arthroscopy",
      "orthopedic-consultation",
    ],
  },
  {
    key: "ivf",
    label: "IVF AND WOMEN'S HEALTH",
    heading: "IVF, fertility and gynaecology consultations",
    doctor: "simrandeep",
    doctorUrl: "/doctors/dr-simrandeep-kaur/",
    landing: "/treatments/ivf/",
    slugs: [
      "ivf-treatment",
      "iui-treatment",
      "infertility-care",
      "fertility-evaluation",
      "pregnancy-care",
      "womens-health",
    ],
  },
];

export const locationAreas = {
  janakpuri: {
    name: "Janakpuri",
    clinic: "janakpuri",
    pin: "110058",
    eyebrow: "JANAKPURI, WEST DELHI",
    title:
      "Orthopaedic and IVF Clinic in Janakpuri | GAD Advanced Clinics",
    description:
      "GAD Advanced Clinics is located in C5A Block, Janakpuri. Book orthopaedic, joint replacement, IVF, fertility and gynaecology consultations close to home.",
    h1: "Orthopaedic and IVF care in Janakpuri",
    lede:
      "The clinic sits inside Janakpuri itself, so consultations, reviews and report discussions stay a short walk or auto ride from home.",
    intro: [
      "GAD Advanced Clinics is based at C5A 321 A, Janak Puri, which places it inside the neighbourhood rather than across the city. Residents of the A, B, C and D Blocks, Janakpuri South and the District Centre side can reach the clinic without planning a long journey.",
      "Two specialists consult at the same address. Dr. Parvinder Singh Arora sees patients for joint, bone and mobility concerns, while Dr. Simrandeep Kaur consults on fertility, pregnancy and women's health. Families who need both do not have to travel to two different parts of Delhi.",
    ],
    localValue:
      "Being local matters most for the parts of care that repeat. A post-injury review, a dressing change, a scan discussion or a fertility follow-up is far easier to attend when the clinic is minutes away, which tends to mean fewer missed reviews.",
    travel: {
      drive:
        "The clinic is inside Janakpuri, a few minutes from the C-Block and B-Block markets.",
      metro:
        "Janakpuri West and Janakpuri East are both nearby on the Blue Line. Janakpuri West is also an interchange for the Magenta Line.",
      road:
        "Approach from Pankha Road or from the Janakpuri District Centre side.",
    },
    landmarks: [
      "Janakpuri District Centre",
      "C-Block Market, Janakpuri",
      "Janakpuri West Metro Station",
      "Janakpuri East Metro Station",
      "District Park, Janakpuri",
      "Pankha Road",
    ],
    covers: [
      "Janakpuri A, B, C and D Blocks",
      "Janakpuri South",
      "Possangipur",
      "Janakpuri District Centre",
    ],
    orthoCopy:
      "Janakpuri patients commonly come in with knee and hip pain, stiffness that has not settled with the care already tried, sports or household injuries, and questions about whether joint replacement should be considered. Each of these starts with an examination and a discussion rather than an assumption.",
    ivfCopy:
      "Fertility and gynaecology consultations cover infertility evaluation, IVF and IUI discussions, pregnancy care and general women's health concerns. Couples are welcome to attend together, which usually makes the first conversation more useful.",
    faqs: [
      [
        "Where exactly is GAD Advanced Clinics in Janakpuri?",
        "The clinic is at C5A 321 A, Janak Puri, New Delhi 110058, close to the C-Block side of Janakpuri. The Google Maps link on this page opens turn-by-turn directions, and the clinic team can guide you over the phone if you are approaching from an unfamiliar side.",
      ],
      [
        "Can I see an orthopaedic surgeon and a gynaecologist at the same clinic?",
        "Yes. Both specialities consult at this address, though they are separate consultations with separate appointments. If two members of a family need different specialists, the clinic team can try to arrange visits on the same day.",
      ],
      [
        "What are the clinic timings?",
        "The Janakpuri clinic is generally open Monday to Saturday from 9 AM to 9 PM and on Sunday from 10 AM to 1 PM. Doctor availability within those hours varies, so please confirm when you request an appointment.",
      ],
      [
        "Do I need an appointment or can I walk in?",
        "You can call or send a WhatsApp enquiry, and the team will confirm a slot. Requesting a time in advance usually means less waiting, which is worth doing if you are bringing an elderly parent or a child.",
      ],
      [
        "Is parking available near the clinic?",
        "There is street parking around the C5A Block area and near the District Centre. If parking is difficult on a busy day, an auto or cab drop at the clinic entrance is the simpler option.",
      ],
    ],
  },

  vikaspuri: {
    name: "Vikaspuri",
    clinic: "janakpuri",
    pin: "110018",
    eyebrow: "NEAR VIKASPURI, WEST DELHI",
    title:
      "Orthopaedic and Fertility Clinic Near Vikaspuri | GAD Clinics",
    description:
      "Vikaspuri residents can reach GAD Advanced Clinics in Janakpuri via Jail Road for orthopaedic, joint replacement, IVF and gynaecology consultations.",
    h1: "Specialist orthopaedic and fertility care for Vikaspuri",
    lede:
      "Jail Road and Pankha Road connect Vikaspuri directly to the clinic in C5A Block, Janakpuri.",
    intro: [
      "Vikaspuri sits immediately west of Janakpuri, which makes GAD Advanced Clinics one of the closer options for a specialist opinion without heading towards central Delhi or a large hospital campus.",
      "Patients from the Vikaspuri blocks, Meera Bagh and the Jail Road stretch come in for orthopaedic assessments and for fertility and gynaecology consultations. Both run from the same address at C5A 321 A, Janak Puri.",
    ],
    localValue:
      "A nearby clinic changes how practical a treatment plan is. Fertility care often involves timed visits, and orthopaedic recovery involves scheduled reviews. A fifteen minute journey makes both easier to keep up with than a cross-city trip.",
    travel: {
      drive:
        "Usually a 10 to 15 minute drive from Vikaspuri District Centre, depending on traffic on Jail Road.",
      metro:
        "Uttam Nagar East and Janakpuri West are the closest Blue Line stations, followed by a short auto ride.",
      road:
        "Jail Road and Pankha Road both lead across to C5A Block, Janakpuri.",
    },
    landmarks: [
      "Vikaspuri District Centre",
      "Jail Road",
      "Meera Bagh",
      "Possangipur",
      "Hari Nagar",
      "Uttam Nagar East Metro Station",
    ],
    covers: [
      "Vikaspuri A to G Blocks",
      "Meera Bagh",
      "Jail Road area",
      "Possangipur",
    ],
    orthoCopy:
      "Common reasons Vikaspuri patients book an orthopaedic slot include knee pain that limits stairs, shoulder and sports injuries, fractures that need follow-up, and second opinions on whether a joint replacement is the right step. The consultation covers the options and their trade-offs.",
    ivfCopy:
      "Fertility consultations range from a first evaluation through to discussions about IUI and IVF, along with pregnancy care and gynaecological concerns. Reports you already have from a Vikaspuri lab or an earlier clinic can be reviewed at the visit.",
    faqs: [
      [
        "How long does it take to reach the clinic from Vikaspuri?",
        "Most patients report 10 to 15 minutes by car via Jail Road, though peak-hour traffic can stretch that. By metro, Uttam Nagar East or Janakpuri West followed by a short auto ride is the usual route.",
      ],
      [
        "Which specialist should I book for knee or shoulder pain?",
        "Joint, bone and mobility concerns are seen by Dr. Parvinder Singh Arora, Consultant Orthopaedic and Joint Replacement Surgeon. After examining you he can advise whether imaging or further assessment would be useful.",
      ],
      [
        "Are fertility consultations available for couples travelling from Vikaspuri?",
        "Yes, and attending together is often helpful because fertility evaluation usually looks at both partners. Dr. Simrandeep Kaur consults on infertility, IVF and reproductive medicine.",
      ],
      [
        "Can I bring older X-rays and reports with me?",
        "Please do. Previous imaging, blood reports, discharge summaries and a list of current medicines all help the specialist understand what has already been tried. If you do not have records, you can still attend.",
      ],
      [
        "Do you have evening appointments for working patients?",
        "The Janakpuri clinic generally runs until 9 PM from Monday to Saturday, so later slots are often possible. Ask for an evening time when you request the appointment and the team will confirm availability.",
      ],
    ],
  },

  "uttam-nagar": {
    name: "Uttam Nagar",
    clinic: "janakpuri",
    pin: "110059",
    eyebrow: "NEAR UTTAM NAGAR, WEST DELHI",
    title:
      "Joint Replacement and IVF Specialists Near Uttam Nagar | GAD Clinics",
    description:
      "Travelling from Uttam Nagar, Mohan Garden or Hastsal? GAD Advanced Clinics in Janakpuri offers orthopaedic, joint replacement, IVF and fertility consultations.",
    h1: "Joint, bone and fertility consultations close to Uttam Nagar",
    lede:
      "Najafgarh Road links the Uttam Nagar belt to the clinic in Janakpuri, with Blue Line stations at both ends.",
    intro: [
      "Uttam Nagar and the surrounding colonies are among the most densely populated parts of West Delhi, and specialist appointments there often mean a trip towards Dwarka or central Delhi. GAD Advanced Clinics in Janakpuri is a closer alternative for orthopaedic and fertility opinions.",
      "Patients travelling from Mohan Garden, Nawada, Hastsal and the Uttam Nagar markets are seen at C5A 321 A, Janak Puri, where both specialities consult.",
    ],
    localValue:
      "For anyone weighing a major decision such as knee replacement or starting fertility treatment, the ability to return easily for a follow-up discussion is worth as much as the first appointment. The metro connection makes repeat visits straightforward even without a car.",
    travel: {
      drive:
        "Roughly 15 to 20 minutes via Najafgarh Road or Pankha Road, traffic depending.",
      metro:
        "Uttam Nagar East and Uttam Nagar West on the Blue Line run direct to Janakpuri West, then a short auto ride to C5A Block.",
      road:
        "Najafgarh Road is the main approach, joining Janakpuri from the west.",
    },
    landmarks: [
      "Uttam Nagar East Metro Station",
      "Uttam Nagar West Metro Station",
      "Najafgarh Road",
      "Nawada Metro Station",
      "Mohan Garden",
      "Hastsal",
    ],
    covers: ["Mohan Garden", "Nawada", "Hastsal", "Matiala", "Bindapur side"],
    orthoCopy:
      "Orthopaedic consultations here frequently involve long-standing knee and back-related joint pain, work and road injuries needing fracture care, and families seeking a clear second opinion before agreeing to surgery. Nothing is decided before an individual assessment.",
    ivfCopy:
      "Fertility consultations cover infertility evaluation, IUI, IVF, recurrent difficulty conceiving, pregnancy care and women's health. The first appointment is a conversation about history and relevant tests rather than an immediate treatment plan.",
    faqs: [
      [
        "Is the clinic easy to reach from Uttam Nagar by metro?",
        "Yes. Uttam Nagar East and Uttam Nagar West are on the same Blue Line corridor as Janakpuri West, so it is a direct ride followed by a short auto to C5A Block, Janakpuri.",
      ],
      [
        "Can I get a second opinion on a knee replacement recommendation?",
        "Yes. Bring any imaging and the advice you have already received. Dr. Parvinder Singh Arora can examine you, explain what the findings suggest and discuss both non-surgical options and replacement where it is relevant. A consultation does not commit you to a procedure.",
      ],
      [
        "Which fertility services can I ask about?",
        "Fertility evaluation, IUI, IVF, infertility care, pregnancy care and general gynaecology are all discussed at the clinic. Which of these is appropriate depends entirely on your assessment.",
      ],
      [
        "Can I bring an elderly parent for an orthopaedic consultation?",
        "Yes, and it is worth mentioning any mobility difficulty when you book so the team can plan the visit. A cab or auto drop at the clinic entrance keeps the walk to a minimum.",
      ],
      [
        "How do I book without travelling to the clinic first?",
        "Call +91 98711 89004, send a WhatsApp enquiry, or use the appointment request form on the site. The clinic team will contact you to confirm a time before you travel.",
      ],
    ],
  },

  "tilak-nagar": {
    name: "Tilak Nagar",
    clinic: "janakpuri",
    pin: "110018",
    eyebrow: "NEAR TILAK NAGAR, WEST DELHI",
    title:
      "Orthopaedic and IVF Consultations Near Tilak Nagar | GAD Clinics",
    description:
      "GAD Advanced Clinics is a short drive from Tilak Nagar via Najafgarh Road, with orthopaedic, joint replacement, IVF and gynaecology consultations in Janakpuri.",
    h1: "Orthopaedic and IVF consultations a short drive from Tilak Nagar",
    lede:
      "Tilak Nagar is only a couple of metro stops from Janakpuri West, with the clinic a short ride from there.",
    intro: [
      "Tilak Nagar, Khyala and Subhash Nagar sit along the same Najafgarh Road corridor as Janakpuri, which keeps GAD Advanced Clinics within easy reach for a specialist consultation.",
      "Orthopaedic care with Dr. Parvinder Singh Arora and fertility, pregnancy and gynaecology care with Dr. Simrandeep Kaur are both available at C5A 321 A, Janak Puri.",
    ],
    localValue:
      "Patients from this side of West Delhi often have the choice between a large hospital and a specialist clinic. A clinic visit tends to mean a longer conversation with the consultant who will actually be looking after you, which is the part most people say they want.",
    travel: {
      drive:
        "About 10 minutes from Tilak Nagar main market along Najafgarh Road.",
      metro:
        "Tilak Nagar sits on the Blue Line a short run from Janakpuri West.",
      road: "Najafgarh Road and Jail Road both connect the two areas.",
    },
    landmarks: [
      "Tilak Nagar Metro Station",
      "Tilak Nagar Main Market",
      "Najafgarh Road",
      "Khyala",
      "Subhash Nagar",
      "Hari Nagar",
    ],
    covers: ["Khyala", "Subhash Nagar", "Hari Nagar", "Tilak Nagar markets"],
    orthoCopy:
      "Orthopaedic appointments from this area often follow a fall or sports injury, or ongoing knee and hip pain that has started to affect walking and stairs. Arthroscopy, fracture management and joint replacement are all discussed where the assessment points that way.",
    ivfCopy:
      "Women's health and fertility consultations include infertility evaluation, IUI and IVF discussions, PCOS and menstrual concerns, and pregnancy care including closer monitoring where it is needed.",
    faqs: [
      [
        "How far is the clinic from Tilak Nagar?",
        "Tilak Nagar is on the same Blue Line corridor as Janakpuri West, and by road it is usually about a 10 minute drive along Najafgarh Road outside peak hours.",
      ],
      [
        "Is there a GAD clinic closer to Tilak Nagar than Janakpuri?",
        "There is a second consulting location at E 22, G1-A, Block G, Rajouri Garden 110027, which runs a midday session of 11 AM to 1 PM. The Janakpuri clinic at C5A 321 A keeps much longer hours, so most patients find it the easier one to book.",
      ],
      [
        "Can I discuss arthroscopy or a sports injury?",
        "Yes. Arthroscopy is one of the areas Dr. Parvinder Singh Arora consults on, alongside trauma and joint replacement. Whether it suits your case depends on examination and imaging findings.",
      ],
      [
        "Do you provide pregnancy care as well as fertility treatment?",
        "Yes. Dr. Simrandeep Kaur consults on pregnancy care and high-risk pregnancy management as well as infertility and IVF, so care does not have to move elsewhere once a pregnancy is confirmed.",
      ],
      [
        "What should I bring to a first visit?",
        "Any reports or imaging you already have, a list of current medicines, and a short note of your main questions. Knowing when symptoms started and what makes them better or worse is genuinely useful to the specialist.",
      ],
    ],
  },

  "mahavir-enclave": {
    name: "Mahavir Enclave",
    clinic: "janakpuri",
    pin: "110045",
    eyebrow: "NEAR MAHAVIR ENCLAVE, WEST DELHI",
    title:
      "Bone, Joint and Fertility Care Near Mahavir Enclave | GAD Clinics",
    description:
      "Mahavir Enclave and Sitapuri residents can reach GAD Advanced Clinics in Janakpuri via Pankha Road for orthopaedic, IVF and gynaecology consultations.",
    h1: "Bone, joint and fertility care near Mahavir Enclave",
    lede:
      "Pankha Road runs almost directly from Mahavir Enclave to the clinic in C5A Block, Janakpuri.",
    intro: [
      "Mahavir Enclave, Sitapuri and the Palam side sit just south of Janakpuri, which makes GAD Advanced Clinics one of the nearest places for an orthopaedic or fertility opinion from a consultant rather than a general practice.",
      "The clinic address is C5A 321 A, Janak Puri, reached from Mahavir Enclave via Pankha Road or past Dabri Mor.",
    ],
    localValue:
      "Injuries and joint problems rarely resolve in a single visit, and fertility care is almost always a sequence of appointments. Keeping those within a ten minute journey removes a practical obstacle that otherwise causes people to drop out of care partway through.",
    travel: {
      drive:
        "Usually around 10 minutes via Pankha Road or through Dabri Mor.",
      metro:
        "Dabri Mor to Janakpuri South on the Magenta Line is the nearest station, with Janakpuri West for Blue Line connections.",
      road: "Pankha Road connects Mahavir Enclave straight to C5A Block.",
    },
    landmarks: [
      "Dabri Mor to Janakpuri South Metro Station",
      "Pankha Road",
      "Sitapuri",
      "Palam Village",
      "Mahavir Enclave Part 1 and Part 2",
      "Dashrath Puri Metro Station",
    ],
    covers: ["Sitapuri", "Palam", "Mahavir Enclave Part 1, 2 and 3", "Sagarpur side"],
    orthoCopy:
      "Orthopaedic consultations here often start after an accident or a fall, where a fracture needs managing and reviewing, or with joint pain that has slowly reduced how far someone can comfortably walk. The specialist explains what the examination and any imaging actually show.",
    ivfCopy:
      "Fertility and gynaecology consultations cover infertility evaluation, IVF and IUI, pregnancy care and women's health concerns. Each plan follows an individual assessment, so the first visit is about understanding your situation.",
    faqs: [
      [
        "What is the quickest route from Mahavir Enclave?",
        "Pankha Road is the most direct approach to C5A Block, Janakpuri, and the drive is usually around 10 minutes. By metro, Dabri Mor to Janakpuri South on the Magenta Line is the closest station.",
      ],
      [
        "Can fracture follow-up and dressing reviews be done at the clinic?",
        "Fracture management is one of the orthopaedic areas the clinic consults on, including review appointments after the initial treatment. Please mention what has already been done when you book so the right slot is arranged.",
      ],
      [
        "Do you look after pregnancy as well as fertility treatment?",
        "Yes. Pregnancy care and high-risk pregnancy management are part of Dr. Simrandeep Kaur's practice, along with infertility and IVF consultations.",
      ],
      [
        "Is the clinic open on Sunday?",
        "The Janakpuri clinic generally has Sunday hours of 10 AM to 1 PM, which suits patients who cannot take time off during the week. Confirm the slot in advance, since Sunday availability is limited.",
      ],
      [
        "Do I need tests done before my appointment?",
        "No. Please do not arrange tests based on a web page. Bring whatever reports you already have and the specialist will advise whether anything further would be useful for your case.",
      ],
    ],
  },

  dabri: {
    name: "Dabri",
    clinic: "janakpuri",
    pin: "110045",
    eyebrow: "NEAR DABRI, WEST DELHI",
    title:
      "Orthopaedic Surgeon and IVF Doctor Near Dabri | GAD Clinics",
    description:
      "GAD Advanced Clinics is a short drive from Dabri and Dabri Mor, offering orthopaedic, joint replacement, IVF, fertility and pregnancy consultations in Janakpuri.",
    h1: "Your nearest orthopaedic and IVF clinic from Dabri",
    lede:
      "Dabri Mor sits at the southern edge of Janakpuri, putting the clinic within a few minutes' drive.",
    intro: [
      "Dabri, Dabri Extension and the Dabri Mor junction adjoin Janakpuri, so GAD Advanced Clinics is effectively a neighbourhood clinic for this area rather than a trip across Delhi.",
      "Orthopaedic and fertility consultations both run from C5A 321 A, Janak Puri, a short distance up Pankha Road from Dabri Mor.",
    ],
    localValue:
      "Short travel distance matters most for the unglamorous parts of care: a review after a cast comes off, a repeat scan discussion, a question that came up a week later. Patients from Dabri can usually attend these without rearranging a whole day.",
    travel: {
      drive: "Often under 10 minutes from Dabri Mor along Pankha Road.",
      metro:
        "Dabri Mor to Janakpuri South on the Magenta Line is the closest station to the area.",
      road: "Pankha Road connects Dabri Mor north into Janakpuri.",
    },
    landmarks: [
      "Dabri Mor",
      "Dabri Mor to Janakpuri South Metro Station",
      "Dabri Extension",
      "Sitapuri",
      "Pankha Road",
      "Janakpuri District Centre",
    ],
    covers: ["Dabri Extension", "Dabri village", "Sitapuri", "Vashisht Park side"],
    orthoCopy:
      "Patients from Dabri are seen for joint pain affecting daily movement, injuries needing fracture assessment, and discussions about knee or hip replacement when earlier care has not given enough relief. The consultation sets out the realistic options.",
    ivfCopy:
      "Fertility consultations include a first evaluation, IUI and IVF discussions, infertility care for couples, pregnancy care and gynaecological concerns such as PCOS and menstrual irregularity.",
    faqs: [
      [
        "How close is the clinic to Dabri Mor?",
        "C5A Block, Janakpuri is a short run north along Pankha Road from Dabri Mor, usually under 10 minutes by car or auto. The nearest metro station to the area is Dabri Mor to Janakpuri South on the Magenta Line.",
      ],
      [
        "Can I come in just for a follow-up review?",
        "Yes. Review appointments after an injury or procedure are a normal part of orthopaedic care. Mention that it is a follow-up when you book so the team allocates an appropriate slot.",
      ],
      [
        "Which doctor handles IVF and infertility?",
        "Dr. Simrandeep Kaur, Consultant in Infertility, IVF and Endoscopic Surgery, consults on fertility and reproductive medicine at the clinic.",
      ],
      [
        "Are both specialities available on the same day?",
        "Often yes, though doctor availability varies through the week. If two family members need different specialists, tell the team when booking and they will try to arrange both visits together.",
      ],
      [
        "Can the clinic send me directions on WhatsApp?",
        "Yes. Send an enquiry through the WhatsApp option on this page and the team can share the clinic location along with a confirmed appointment time.",
      ],
    ],
  },

  bindapur: {
    name: "Bindapur",
    clinic: "janakpuri",
    pin: "110059",
    eyebrow: "NEAR BINDAPUR, WEST DELHI",
    title:
      "Knee, Hip and Fertility Consultations Near Bindapur | GAD Clinics",
    description:
      "Bindapur, Mohan Garden and Matiala residents can consult orthopaedic and IVF specialists at GAD Advanced Clinics, C5A Block, Janakpuri, West Delhi.",
    h1: "Orthopaedic and fertility consultations near Bindapur",
    lede:
      "Bindapur connects to Janakpuri through Najafgarh Road, with Dwarka Mor and Uttam Nagar West the nearest metro stations.",
    intro: [
      "Bindapur sits between Uttam Nagar and the Dwarka corridor, where specialist appointments usually mean heading into Dwarka or towards central Delhi. GAD Advanced Clinics in Janakpuri is a closer option in the other direction.",
      "Consultations for both specialities are held at C5A 321 A, Janak Puri, reached from Bindapur via Najafgarh Road or Pankha Road.",
    ],
    localValue:
      "A specialist clinic within a 20 minute journey makes it realistic to get a considered opinion before committing to surgery or fertility treatment, and to come back with questions afterwards rather than deciding everything in one appointment.",
    travel: {
      drive:
        "About 15 to 20 minutes via Najafgarh Road or Pankha Road, depending on traffic.",
      metro:
        "Dwarka Mor and Uttam Nagar West on the Blue Line are the nearest stations, running direct to Janakpuri West.",
      road: "Najafgarh Road is the usual approach into Janakpuri.",
    },
    landmarks: [
      "Dwarka Mor Metro Station",
      "Uttam Nagar West Metro Station",
      "Bindapur Main Road",
      "Mohan Garden",
      "Matiala",
      "Najafgarh Road",
    ],
    covers: ["Mohan Garden", "Matiala", "Dwarka Mor side", "Bindapur blocks"],
    orthoCopy:
      "Orthopaedic consultations from this area commonly concern knee and hip pain, injuries from work or the road, and families wanting clarity on whether joint replacement is being recommended too early. The specialist explains what the findings support.",
    ivfCopy:
      "Fertility care covers evaluation for couples who have been trying for some time, IUI and IVF discussions, recurrent IVF difficulty, pregnancy care and women's health consultations.",
    faqs: [
      [
        "What is the best way to reach the clinic from Bindapur?",
        "By road, Najafgarh Road into Janakpuri is the usual route and takes around 15 to 20 minutes. By metro, Dwarka Mor or Uttam Nagar West on the Blue Line runs direct to Janakpuri West, followed by a short auto ride.",
      ],
      [
        "Do you see patients who have had IVF elsewhere without success?",
        "Yes. Dr. Simrandeep Kaur consults on infertility including previous unsuccessful IVF cycles. Bring your earlier cycle records and reports, as these shape what the discussion can usefully cover.",
      ],
      [
        "Can I ask about non-surgical options for knee pain first?",
        "Yes, and this is a reasonable thing to ask. An orthopaedic consultation covers options other than surgery, what each may achieve and their limitations, before any decision about a procedure is considered.",
      ],
      [
        "Is an appointment needed for a first visit?",
        "It is advisable. Requesting a slot by phone or WhatsApp means a shorter wait and confirmation that the specialist you need is consulting that day.",
      ],
      [
        "How do I find out the consultation fee?",
        "Please call +91 98711 89004 or send a WhatsApp enquiry. The clinic team can confirm current consultation charges and what the first visit involves.",
      ],
    ],
  },
  /* ── Rajouri Garden cluster ─────────────────────────────────────────
     The Rajouri Garden rooms run a short midday session, so every page
     in this cluster is explicit about that and points to Janakpuri for
     full-day availability. ───────────────────────────────────────────── */

  "rajouri-garden": {
    name: "Rajouri Garden",
    clinic: "rajouri-garden",
    pin: "110027",
    eyebrow: "RAJOURI GARDEN, WEST DELHI",
    title: "Orthopaedic and IVF Clinic in Rajouri Garden | GAD Clinics",
    description:
      "GAD Advanced Clinics consults from E 22, G1-A, Block G, Rajouri Garden. Orthopaedic, joint, IVF, fertility and gynaecology consultations in West Delhi.",
    h1: "Orthopaedic and IVF consultations in Rajouri Garden",
    lede:
      "The Rajouri Garden rooms are in Block G, minutes from the main market and the metro interchange, with a midday consulting session.",
    intro: [
      "GAD Advanced Clinics consults from E 22, G1-A, Block G, Rajouri Garden, alongside the main clinic in Janakpuri. For patients on this side of West Delhi, Ring Road and the Rajouri Garden metro interchange make it the easier of the two to reach.",
      "This location runs a shorter midday session rather than full-day hours, so it suits a planned consultation or a review rather than a walk-in. The clinic team confirms which specialist is consulting on the day you book.",
    ],
    localValue:
      "The midday slot works well for people who are already in the area, whether that is for work near Ring Road or an errand around the market. If you need an early or late appointment, the Janakpuri clinic runs from 9 AM to 9 PM and is a short ride down the Blue Line.",
    travel: {
      drive:
        "The rooms are inside Rajouri Garden, a few minutes from the main market and Ring Road.",
      metro:
        "Rajouri Garden is an interchange between the Blue Line and the Pink Line, so it is a direct ride from much of west and north-west Delhi.",
      road:
        "Approach from Ring Road, or from the Najafgarh Road side via Raja Garden Chowk.",
    },
    landmarks: [
      "Rajouri Garden Metro Station",
      "Rajouri Garden Main Market",
      "City Square Mall",
      "TDI Mall",
      "Raja Garden Chowk",
      "Ring Road",
    ],
    covers: [
      "Rajouri Garden Block G",
      "Raja Garden",
      "Mansarovar Garden",
      "Vishal Enclave",
    ],
    orthoCopy:
      "Orthopaedic consultations here cover joint and bone concerns, injuries that need assessment, and discussions about whether knee or hip replacement should be considered. Where a longer appointment or imaging review is needed, the specialist may suggest continuing at the Janakpuri clinic.",
    ivfCopy:
      "Fertility and gynaecology consultations cover infertility evaluation, IUI and IVF discussions, pregnancy care and women's health. Couples are welcome to attend together, and earlier reports can be reviewed at the visit.",
    faqs: [
      [
        "Where in Rajouri Garden is the clinic?",
        "The consulting rooms are at E 22, G1-A, Block G, Rajouri Garden, New Delhi 110027, close to the main market and Ring Road. The map link on this page opens directions, and the clinic team can guide you in if you are approaching from Raja Garden Chowk.",
      ],
      [
        "What are the Rajouri Garden consulting hours?",
        "This location runs a midday session of 11 AM to 1 PM. Because the window is short, please call ahead so the team can confirm the day and the specialist consulting. For longer hours, the Janakpuri clinic is open Monday to Saturday from 9 AM to 9 PM.",
      ],
      [
        "Should I book Rajouri Garden or Janakpuri?",
        "Choose whichever is easier to reach, but note the difference in hours. Rajouri Garden suits a planned midday appointment; Janakpuri has a much wider choice of slots including evenings and Sunday mornings, and is the better option if you need a longer appointment.",
      ],
      [
        "Can both specialities be seen at this location?",
        "Orthopaedic and fertility consultations are both offered by the practice, but which specialist consults at Rajouri Garden varies by day because of the short session. Mention the speciality you need when you book and the team will confirm.",
      ],
      [
        "Is it easier to come by metro or by car?",
        "Rajouri Garden is a Blue Line and Pink Line interchange, so the metro is usually the simpler option at midday. If you drive, Ring Road is the main approach and the market area has paid parking nearby.",
      ],
    ],
  },

  "tagore-garden": {
    name: "Tagore Garden",
    clinic: "rajouri-garden",
    pin: "110027",
    eyebrow: "NEAR TAGORE GARDEN, WEST DELHI",
    title: "Orthopaedic and Fertility Clinic Near Tagore Garden | GAD Clinics",
    description:
      "Tagore Garden and Vishal Enclave residents can consult orthopaedic and IVF specialists at GAD Advanced Clinics, Block G, Rajouri Garden, one metro stop away.",
    h1: "Bone, joint and fertility care near Tagore Garden",
    lede:
      "Tagore Garden is one Blue Line stop from Rajouri Garden, where the clinic's Block G rooms hold a midday session.",
    intro: [
      "Tagore Garden sits between Subhash Nagar and Rajouri Garden on the Blue Line, which puts the GAD consulting rooms in Block G about a stop away. For most residents it is a ten minute journey rather than a trip across the city.",
      "Orthopaedic and fertility consultations are both offered by the practice. The Rajouri Garden session runs 11 AM to 1 PM, and the Janakpuri clinic covers the same specialities across much longer hours.",
    ],
    localValue:
      "Specialist care in this part of West Delhi usually means choosing between a large hospital and travelling further out. A nearby consulting clinic keeps the first appointment, and any review that follows, inside a short local trip.",
    travel: {
      drive:
        "Usually under 10 minutes along Najafgarh Road towards Raja Garden Chowk.",
      metro:
        "Tagore Garden is one Blue Line stop from Rajouri Garden, then a short walk or auto to Block G.",
      road:
        "Najafgarh Road east towards Raja Garden, or Ring Road if you are coming from the Pacific Mall side.",
    },
    landmarks: [
      "Tagore Garden Metro Station",
      "Pacific Mall",
      "Najafgarh Road",
      "Vishal Enclave",
      "Raja Garden Chowk",
      "Mansarovar Garden",
    ],
    covers: [
      "Vishal Enclave",
      "Tagore Garden Extension",
      "Mansarovar Garden",
      "Raja Garden",
    ],
    orthoCopy:
      "Patients from Tagore Garden commonly ask about knee and shoulder pain, injuries that have not settled, and whether a joint problem needs imaging. The consultation covers what the examination shows and which options are reasonable to consider.",
    ivfCopy:
      "Fertility consultations cover a first evaluation for couples, IUI and IVF discussions, pregnancy care and gynaecological concerns such as PCOS and irregular cycles.",
    faqs: [
      [
        "How far is the clinic from Tagore Garden?",
        "Rajouri Garden is the next Blue Line stop, and by road it is usually under 10 minutes along Najafgarh Road. The consulting rooms are at E 22, G1-A, Block G, Rajouri Garden.",
      ],
      [
        "What time can I be seen?",
        "The Rajouri Garden session runs 11 AM to 1 PM, so appointments there are midday. If that does not suit, the Janakpuri clinic is open Monday to Saturday 9 AM to 9 PM and Sunday mornings, and is also a short Blue Line ride from Tagore Garden.",
      ],
      [
        "Can I bring scans done at a local diagnostic centre?",
        "Yes, and it helps. Bring X-rays, ultrasound or blood reports you already have, along with a list of current medicines. If you have no records, the specialist can still assess you and advise what, if anything, is worth checking.",
      ],
      [
        "Do you see children or elderly patients for bone problems?",
        "Orthopaedic consultations are available for adults including elderly patients, where mobility and joint pain are common reasons to come in. Mention any difficulty walking when you book so the visit can be planned around it.",
      ],
      [
        "How do I confirm an appointment before travelling?",
        "Call +91 98711 89004 or send a WhatsApp enquiry. Because the Rajouri Garden window is short, confirming first is worth doing rather than arriving unannounced.",
      ],
    ],
  },

  "punjabi-bagh": {
    name: "Punjabi Bagh",
    clinic: "rajouri-garden",
    pin: "110026",
    eyebrow: "NEAR PUNJABI BAGH, WEST DELHI",
    title: "Joint Replacement and IVF Specialists Near Punjabi Bagh | GAD Clinics",
    description:
      "Punjabi Bagh residents can reach GAD Advanced Clinics at Block G, Rajouri Garden on the Pink Line for orthopaedic, joint replacement, IVF and gynaecology consultations.",
    h1: "Orthopaedic and IVF consultations near Punjabi Bagh",
    lede:
      "Punjabi Bagh West connects directly to Rajouri Garden on the Pink Line, with the clinic's Block G rooms close to the station.",
    intro: [
      "Punjabi Bagh sits just north of Rajouri Garden across Ring Road, which makes the GAD consulting rooms in Block G one of the nearer options for an orthopaedic or fertility opinion from a consultant rather than a hospital outpatient queue.",
      "Punjabi Bagh West and Rajouri Garden are both on the Pink Line, so the journey is direct. The Rajouri Garden session runs 11 AM to 1 PM; the Janakpuri clinic covers the same specialities with far wider hours.",
    ],
    localValue:
      "Ring Road makes this a short trip by car outside peak hours, and the Pink Line makes it straightforward without one. Either way, coming back for a review appointment is a local errand rather than an afternoon out.",
    travel: {
      drive:
        "Usually around 10 to 15 minutes across Ring Road, depending on traffic at Raja Garden.",
      metro:
        "Punjabi Bagh West runs direct to Rajouri Garden on the Pink Line, then a short walk or auto to Block G.",
      road: "Ring Road south towards Raja Garden Chowk is the usual approach.",
    },
    landmarks: [
      "Punjabi Bagh West Metro Station",
      "Punjabi Bagh Main Market",
      "Ring Road",
      "Punjabi Bagh Club",
      "Madipur",
      "Shivaji Park",
    ],
    covers: [
      "Punjabi Bagh East and West",
      "Madipur",
      "Shivaji Park",
      "Paschim Vihar side",
    ],
    orthoCopy:
      "Orthopaedic appointments from Punjabi Bagh often concern long-standing knee or hip pain, a second opinion on a replacement that has been suggested elsewhere, or an injury that needs proper assessment. The specialist sets out what the findings actually support.",
    ivfCopy:
      "Fertility care covers evaluation for couples who have been trying for some time, IUI and IVF discussions including previous unsuccessful cycles, pregnancy care and general women's health.",
    faqs: [
      [
        "What is the easiest route from Punjabi Bagh?",
        "Punjabi Bagh West and Rajouri Garden are both on the Pink Line, so the metro is direct. By car, Ring Road south towards Raja Garden Chowk usually takes 10 to 15 minutes outside peak hours.",
      ],
      [
        "Can I get a second opinion before agreeing to joint replacement?",
        "Yes, and it is a common reason people book. Bring your imaging and whatever advice you have already been given. The consultation covers non-surgical options as well as replacement, and does not commit you to a procedure.",
      ],
      [
        "Are the Rajouri Garden hours suitable for a working schedule?",
        "The Rajouri Garden session is 11 AM to 1 PM, which suits some schedules and not others. The Janakpuri clinic runs Monday to Saturday until 9 PM and Sunday mornings, so evening and weekend appointments are available there.",
      ],
      [
        "Which doctor would I be seeing?",
        "Orthopaedic care is led by Dr. Parvinder Singh Arora and fertility and gynaecology by Dr. Simrandeep Kaur. Which of them consults at Rajouri Garden on a given day varies, so mention the speciality when you book.",
      ],
      [
        "Do I need to prepare anything before a fertility consultation?",
        "Bring any earlier reports, cycle records or previous treatment details you have. Nothing needs to be arranged in advance on the basis of a web page, and the specialist will advise what is useful after talking to you.",
      ],
    ],
  },

  "subhash-nagar": {
    name: "Subhash Nagar",
    clinic: "rajouri-garden",
    pin: "110027",
    eyebrow: "NEAR SUBHASH NAGAR, WEST DELHI",
    title: "Orthopaedic and IVF Consultations Near Subhash Nagar | GAD Clinics",
    description:
      "Subhash Nagar sits between both GAD Advanced Clinics locations. Book orthopaedic, joint, IVF and gynaecology consultations at Rajouri Garden or Janakpuri.",
    h1: "Two clinic options within reach of Subhash Nagar",
    lede:
      "Subhash Nagar sits on the Blue Line between the Janakpuri and Rajouri Garden clinics, so either is a short ride.",
    intro: [
      "Subhash Nagar is one of the few areas with both GAD locations close by. Rajouri Garden is a couple of stops east on the Blue Line, and the main Janakpuri clinic is a similar distance west along Najafgarh Road.",
      "The practical difference is hours rather than distance. Rajouri Garden runs a midday session of 11 AM to 1 PM; Janakpuri is open Monday to Saturday from 9 AM to 9 PM and on Sunday mornings.",
    ],
    localValue:
      "Having two options matters most when a follow-up has to fit around work. A midday review near Rajouri Garden on one visit and an evening appointment in Janakpuri on the next is perfectly workable, since both are the same practice and the same specialists.",
    travel: {
      drive:
        "Around 10 minutes to Rajouri Garden via Najafgarh Road, and a similar run west to the Janakpuri clinic.",
      metro:
        "Subhash Nagar is on the Blue Line, with Rajouri Garden a couple of stops east and Janakpuri West a short run in the other direction.",
      road:
        "Najafgarh Road connects Subhash Nagar to both locations, meeting Ring Road at Raja Garden.",
    },
    landmarks: [
      "Subhash Nagar Metro Station",
      "Najafgarh Road",
      "Tilak Nagar Main Market",
      "Khyala",
      "Vishal Enclave",
      "Hari Nagar",
    ],
    covers: ["Khyala", "Vishal Enclave", "Tilak Nagar side", "Hari Nagar"],
    orthoCopy:
      "Orthopaedic consultations here cover joint pain that is limiting walking or stairs, injuries needing assessment and follow-up, arthroscopy questions, and replacement discussions where earlier care has not given enough relief.",
    ivfCopy:
      "Fertility and women's health consultations include a first infertility evaluation, IUI and IVF discussions, pregnancy care including closer monitoring where needed, and gynaecological concerns.",
    faqs: [
      [
        "Which of the two clinics should I choose from Subhash Nagar?",
        "Both are a short ride, so pick on hours. Rajouri Garden suits a midday appointment between 11 AM and 1 PM. Janakpuri has a far wider choice of slots, including evenings until 9 PM and Sunday mornings.",
      ],
      [
        "Are the same doctors at both locations?",
        "Yes, it is one practice. Dr. Parvinder Singh Arora consults on orthopaedics and Dr. Simrandeep Kaur on fertility and gynaecology. Because the Rajouri Garden session is short, confirm the speciality you need when booking.",
      ],
      [
        "Can my follow-up be at a different location from my first visit?",
        "That is usually possible, since both locations belong to the same practice and your records stay with the clinic. Mention it when you book so the team can arrange the right slot.",
      ],
      [
        "Is the metro or the road quicker?",
        "Both work. The Blue Line runs through Subhash Nagar to Rajouri Garden in one direction and towards Janakpuri in the other. By road, Najafgarh Road connects to both, though Raja Garden can be slow at peak hours.",
      ],
      [
        "What happens at a first orthopaedic appointment?",
        "A conversation about your symptoms and history, an examination, and a review of any reports you bring. The specialist then explains what is likely going on and which options, surgical or not, are worth considering.",
      ],
    ],
  },

  "ramesh-nagar": {
    name: "Ramesh Nagar",
    clinic: "rajouri-garden",
    pin: "110015",
    eyebrow: "NEAR RAMESH NAGAR, WEST DELHI",
    title: "Bone, Joint and Fertility Clinic Near Ramesh Nagar | GAD Clinics",
    description:
      "Ramesh Nagar and Mansarovar Garden residents can consult orthopaedic and IVF specialists at GAD Advanced Clinics, Block G, Rajouri Garden, New Delhi.",
    h1: "Orthopaedic and fertility consultations near Ramesh Nagar",
    lede:
      "Ramesh Nagar is one Blue Line stop from Rajouri Garden, where the clinic consults from Block G.",
    intro: [
      "Ramesh Nagar and Mansarovar Garden sit immediately east of Rajouri Garden, so the GAD consulting rooms in Block G are among the closest places for a specialist orthopaedic or fertility opinion.",
      "The Rajouri Garden session runs 11 AM to 1 PM. The same specialists consult at the Janakpuri clinic across much longer hours, which is worth knowing if a midday slot is difficult.",
    ],
    localValue:
      "Short distance makes a real difference to the parts of care that repeat: a review after an injury, a scan to discuss, a question that surfaces a week later. From Ramesh Nagar none of those require much planning.",
    travel: {
      drive:
        "Usually under 10 minutes west along Najafgarh Road or Ring Road.",
      metro:
        "Ramesh Nagar is one Blue Line stop from Rajouri Garden, then a short ride to Block G.",
      road: "Najafgarh Road or Ring Road, both meeting at Raja Garden Chowk.",
    },
    landmarks: [
      "Ramesh Nagar Metro Station",
      "Mansarovar Garden",
      "Raja Garden Chowk",
      "Najafgarh Road",
      "Ring Road",
      "Moti Nagar",
    ],
    covers: ["Mansarovar Garden", "Raja Garden", "Moti Nagar side", "Ramesh Nagar blocks"],
    orthoCopy:
      "Orthopaedic consultations from this area typically involve knee, hip and shoulder pain, fractures needing review, and questions about whether surgery is the right next step or whether other options are worth trying first.",
    ivfCopy:
      "Fertility consultations cover infertility evaluation, IUI and IVF, care for couples facing repeated difficulty, pregnancy care and general gynaecology.",
    faqs: [
      [
        "How do I reach the clinic from Ramesh Nagar?",
        "Rajouri Garden is the next Blue Line stop, and by road it is usually under 10 minutes along Najafgarh Road or Ring Road. The address is E 22, G1-A, Block G, Rajouri Garden 110027.",
      ],
      [
        "Is an appointment necessary?",
        "It is strongly advisable here, because the Rajouri Garden session is only 11 AM to 1 PM. Call or send a WhatsApp enquiry and the team will confirm a time before you travel.",
      ],
      [
        "Can I discuss arthroscopy or a sports injury?",
        "Yes. Arthroscopy, trauma and joint replacement are all areas the orthopaedic consultant covers. Whether any of them suits your case depends on the examination and imaging findings.",
      ],
      [
        "Do you offer pregnancy care as well as fertility treatment?",
        "Yes. Pregnancy care and high-risk pregnancy management are part of the practice, so care does not have to move elsewhere once a pregnancy is confirmed.",
      ],
      [
        "What if I need a longer or later appointment?",
        "Book at the Janakpuri clinic instead. It runs Monday to Saturday from 9 AM to 9 PM and Sunday 10 AM to 1 PM, with the same specialists.",
      ],
    ],
  },

  "kirti-nagar": {
    name: "Kirti Nagar",
    clinic: "rajouri-garden",
    pin: "110015",
    eyebrow: "NEAR KIRTI NAGAR, WEST DELHI",
    title: "Orthopaedic Surgeon and IVF Doctor Near Kirti Nagar | GAD Clinics",
    description:
      "Kirti Nagar and Moti Nagar residents can reach GAD Advanced Clinics at Block G, Rajouri Garden for orthopaedic, joint replacement, IVF and gynaecology consultations.",
    h1: "Specialist orthopaedic and IVF care near Kirti Nagar",
    lede:
      "Kirti Nagar is a short Blue Line run from Rajouri Garden, with Ring Road connecting the two directly.",
    intro: [
      "Kirti Nagar, Moti Nagar and Shadipur sit along the Ring Road and Blue Line corridor that runs straight into Rajouri Garden, putting the GAD consulting rooms in Block G within a short local trip.",
      "Consultations at Rajouri Garden run 11 AM to 1 PM. The Janakpuri clinic offers the same orthopaedic and fertility care with much wider availability if the midday window is awkward.",
    ],
    localValue:
      "People working around the Kirti Nagar market and industrial area often put off a consultation because of travel. A clinic two stops away makes it realistic to get a joint or fertility concern properly assessed rather than leaving it.",
    travel: {
      drive:
        "Around 10 minutes west along Ring Road towards Raja Garden Chowk.",
      metro:
        "Kirti Nagar is a short Blue Line run to Rajouri Garden, then a brief ride to Block G.",
      road: "Ring Road is the direct approach, joining Najafgarh Road at Raja Garden.",
    },
    landmarks: [
      "Kirti Nagar Metro Station",
      "Kirti Nagar Furniture Market",
      "Ring Road",
      "Moti Nagar",
      "Shadipur",
      "Mansarovar Garden",
    ],
    covers: ["Moti Nagar", "Shadipur", "Kirti Nagar Industrial Area", "Mansarovar Garden"],
    orthoCopy:
      "Work-related and road injuries are a common reason patients from this area come in, alongside joint pain that has built up over time and questions about replacement surgery. Each is assessed individually before any option is discussed.",
    ivfCopy:
      "Fertility and gynaecology consultations cover infertility evaluation for couples, IUI and IVF, recurrent difficulty conceiving, pregnancy care and women's health concerns.",
    faqs: [
      [
        "How long does it take to get there from Kirti Nagar?",
        "Usually around 10 minutes by road along Ring Road, or a short Blue Line run to Rajouri Garden followed by a brief ride to Block G.",
      ],
      [
        "Can I come in after a workplace injury?",
        "Yes. Fracture assessment and injury management are part of orthopaedic care here. For anything acute or severe, go to an emergency department first and use the clinic for assessment and follow-up afterwards.",
      ],
      [
        "Which location has more appointment slots?",
        "Janakpuri. The Rajouri Garden rooms run a 11 AM to 1 PM session, while the Janakpuri clinic is open Monday to Saturday 9 AM to 9 PM and Sunday 10 AM to 1 PM.",
      ],
      [
        "Do you see patients who have had IVF elsewhere without success?",
        "Yes. Previous unsuccessful cycles are a common reason to seek another opinion. Bring your earlier cycle records and reports, as they shape what the discussion can usefully cover.",
      ],
      [
        "How do I book?",
        "Call +91 98711 89004, send a WhatsApp enquiry, or use the appointment request form. The team will confirm the location, day and time before you travel.",
      ],
    ],
  },
};

export const locationSlugs = Object.keys(locationAreas);

/* Clean URL helper — single source of truth for location page paths. */
export const locationHref = (slug) => `/locations/${slug}/`;

/* Which of the two clinics an area belongs to. */
export const clinicFor = (slug) =>
  clinics[locationAreas[slug]?.clinic] || clinics.janakpuri;

/* Slugs grouped by clinic, in the order the clinics are declared. */
export const slugsByClinic = (clinicKey) =>
  locationSlugs.filter((slug) => locationAreas[slug].clinic === clinicKey);

/* LocalBusiness / MedicalClinic + Breadcrumb + FAQ structured data.
   Pure function with no DOM access so the build scripts can import it. */
export function locationSchema(slug) {
  const area = locationAreas[slug];
  if (!area) return null;
  const home = clinicFor(slug);
  const url = `${site}${locationHref(slug)}`;
  const business = {
    "@type": ["MedicalClinic", "LocalBusiness"],
    "@id": `${url}#clinic`,
    name: home.name,
    url,
    branchCode: home.key,
    telephone: home.phone,
    email: home.email,
    medicalSpecialty: ["Orthopedic", "Gynecologic", "Reproductive"],
    address: {
      "@type": "PostalAddress",
      streetAddress: home.streetAddress,
      addressLocality: home.locality,
      addressRegion: home.region,
      postalCode: home.postalCode,
      addressCountry: home.country,
    },
    hasMap: home.maps.place,
    areaServed: [
      { "@type": "Place", name: `${area.name}, New Delhi` },
      ...area.covers.map((place) => ({ "@type": "Place", name: place })),
    ],
    openingHoursSpecification: home.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
  };
  if (home.geo) {
    business.geo = {
      "@type": "GeoCoordinates",
      latitude: home.geo.lat,
      longitude: home.geo.lng,
    };
  }
  return {
    "@context": "https://schema.org",
    "@graph": [
      business,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", "/"],
          ["Nearby Locations", "/locations/"],
          [area.name, locationHref(slug)],
        ].map(([name, itemPath], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          item: `${site}${itemPath}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: area.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}

/* Hub page structured data. */
export function locationsHubSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Areas served by GAD Advanced Clinics",
    itemListElement: locationSlugs.map((slug, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: locationAreas[slug].name,
      url: `${site}${locationHref(slug)}`,
    })),
  };
}
