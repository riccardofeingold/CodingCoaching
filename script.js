const profileData = {
  name: "Your Name",
  headline: "I help students solve programming exercises and improve their code with clear, practical guidance.",
  bio: "Replace this text with your personal introduction, background, and coaching style.",
  email: "you@example.com",
  calendlyUrl: "ADD_YOUR_CALENDLY_LINK_HERE",
  achievements: [
    "Replace this with an achievement (example: Helped students debug complex JavaScript exercises).",
    "Replace this with an achievement (example: Guided beginners through Python fundamentals and project setup).",
    "Replace this with an achievement (example: Coached peers on algorithms, clean code, and code review habits)."
  ],
  services: [
    "Programming exercise support (school, bootcamp, university, self-study).",
    "Debugging sessions to find and fix errors step by step.",
    "Code review and refactoring suggestions for clarity and quality.",
    "Concept explanations for topics like loops, functions, APIs, and data structures.",
    "Project sparring for fresh creative ideas and next steps."
  ],
  preparation: [
    "Send your questions before the meeting so I can prepare focused support.",
    "Share your code in advance (GitHub link, snippets, or files).",
    "Include error messages and what you already tried.",
    "If you want project idea coaching, share your project goal and current concept."
  ],
  agb: [
    "Vertraulichkeit: Dein Code, deine Ideen und Projektunterlagen bleiben dein Eigentum.",
    "Keine Nutzung: Ich verwende oder verwerte deinen Code und deine Ideen nicht fur eigene oder fremde Projekte.",
    "Keine Weitergabe: Ich teile deine Inhalte nicht mit Dritten ohne deine klare Zustimmung.",
    "Zweckbindung: Deine Unterlagen nutze ich nur zur Vorbereitung und Durchfuhrung unserer Session."
  ]
};

// ── SVG icons for service cards (cycles if more than 6 services) ──────────
const SERVICE_ICONS = [
  // terminal / code
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>
  </svg>`,
  // bug / debug
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M8 6.01V6a4 4 0 018 0v.01M3 10h18M5 10v9a2 2 0 002 2h10a2 2 0 002-2v-9M3 14h4m10 0h4"/>
  </svg>`,
  // code review
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/>
  </svg>`,
  // book / concepts
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
  </svg>`,
  // lightbulb / ideas
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M9 18h6M10 22h4M12 2a7 7 0 017 7c0 2.62-1.44 4.9-3.56 6.14L15 17H9l-.44-1.86A7 7 0 015 9a7 7 0 017-7z"/>
  </svg>`,
  // layers / project
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>
  </svg>`,
];

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

// Service card — used in the 3-column grid
function createServiceCard(text, index) {
  const li = document.createElement("li");
  li.className = "svc-card";

  // Split on the first " (" to get a short title vs detail
  const parenIdx = text.indexOf(" (");
  const title  = parenIdx > -1 ? text.slice(0, parenIdx) : text.split(" ").slice(0, 5).join(" ");
  const detail = parenIdx > -1 ? text.slice(parenIdx + 1) : "";

  const icon = document.createElement("div");
  icon.className = "svc-icon";
  icon.innerHTML = SERVICE_ICONS[index % SERVICE_ICONS.length];

  const titleEl = document.createElement("div");
  titleEl.className = "svc-title";
  titleEl.textContent = title;

  li.appendChild(icon);
  li.appendChild(titleEl);

  if (detail) {
    const body = document.createElement("div");
    body.className = "svc-body";
    body.textContent = detail;
    li.appendChild(body);
  }

  return li;
}

// Achievement item — dot + text
function createAchievementItem(text) {
  const li = document.createElement("li");
  li.className = "ach-item";

  const dot = document.createElement("span");
  dot.className = "ach-dot";

  const span = document.createElement("span");
  span.textContent = text;

  li.appendChild(dot);
  li.appendChild(span);
  return li;
}

// Plain list item — arrow + text (prep & AGB)
function createPlainItem(text) {
  const li = document.createElement("li");
  li.className = "plain-li";

  const arrow = document.createElement("span");
  arrow.className = "plain-li-arrow";
  arrow.textContent = "›";

  const span = document.createElement("span");
  span.textContent = text;

  li.appendChild(arrow);
  li.appendChild(span);
  return li;
}

function renderList(id, items, factory) {
  const list = document.getElementById(id);
  if (!list) return;
  list.innerHTML = "";
  items.forEach((item, i) => list.appendChild(factory(item, i)));
}

function isCalendlyConfigured(url) {
  if (!url) return false;
  if (url.includes("ADD_YOUR_CALENDLY_LINK_HERE")) return false;
  return /^https?:\/\//i.test(url);
}

function configureCtas() {
  const hint        = document.getElementById("calendly-hint");
  const bookIds     = ["book-link", "pricing-cta", "contact-book", "nav-cta"];
  const emailIds    = ["email-link", "contact-email"];
  const emailSubject = encodeURIComponent("Zoom coding coaching request");

  bookIds.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (isCalendlyConfigured(profileData.calendlyUrl)) {
      el.href   = profileData.calendlyUrl;
      el.target = "_blank";
      el.rel    = "noopener noreferrer";
    } else {
      el.href = "#contact";
      el.classList.add("btn-disabled");
    }
  });

  emailIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = `mailto:${profileData.email}?subject=${emailSubject}`;
  });

  if (!isCalendlyConfigured(profileData.calendlyUrl) && hint) {
    hint.textContent =
      "Set your Calendly link in script.js (profileData.calendlyUrl) to enable direct booking.";
    hint.classList.remove("hidden");
  }
}

function hydratePage() {
  // Text fields
  setText("headline",   profileData.headline);
  setText("bio",        profileData.bio);
  setText("name",       profileData.name);       // hero h2 inline name
  setText("about-name", profileData.name);        // profile card
  setText("nav-name",   profileData.name);        // nav brand
  setText("email-text", profileData.email);
  setText("year",       new Date().getFullYear().toString());

  // Lists
  renderList("services-list",    profileData.services,    createServiceCard);
  renderList("achievements-list",profileData.achievements, createAchievementItem);
  renderList("prep-list",        profileData.preparation,  createPlainItem);
  renderList("agb-list",         profileData.agb,          createPlainItem);

  configureCtas();
}

hydratePage();
