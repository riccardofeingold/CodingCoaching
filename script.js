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

function setText(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = value;
}

function createListItem(text) {
  const li = document.createElement("li");
  li.className =
    "rounded-xl border border-blue-200/20 bg-blue-deep/45 px-4 py-3 text-blue-100 shadow-sm";
  li.textContent = text;
  return li;
}

function renderList(id, items) {
  const list = document.getElementById(id);
  if (!list) return;
  list.innerHTML = "";
  items.forEach((item) => {
    list.appendChild(createListItem(item));
  });
}

function isCalendlyConfigured(url) {
  if (!url) return false;
  if (url.includes("ADD_YOUR_CALENDLY_LINK_HERE")) return false;
  return /^https?:\/\//i.test(url);
}

function configureCtas() {
  const bookLink = document.getElementById("book-link");
  const emailLink = document.getElementById("email-link");
  const hint = document.getElementById("calendly-hint");

  if (bookLink) {
    if (isCalendlyConfigured(profileData.calendlyUrl)) {
      bookLink.href = profileData.calendlyUrl;
      bookLink.target = "_blank";
      bookLink.rel = "noopener noreferrer";
      hint?.classList.add("hidden");
    } else {
      bookLink.href = "#";
      bookLink.setAttribute("aria-disabled", "true");
      bookLink.classList.add("pointer-events-none", "opacity-60");
      if (hint) {
        hint.textContent =
          "Set your Calendly link in script.js (profileData.calendlyUrl) to enable direct booking.";
        hint.classList.remove("hidden");
      }
    }
  }

  if (emailLink) {
    const subject = encodeURIComponent("Zoom coding coaching request");
    emailLink.href = `mailto:${profileData.email}?subject=${subject}`;
  }
}

function hydratePage() {
  setText("name", profileData.name);
  setText("headline", profileData.headline);
  setText("bio", profileData.bio);
  setText("email-text", profileData.email);
  setText("year", new Date().getFullYear().toString());

  renderList("achievements-list", profileData.achievements);
  renderList("services-list", profileData.services);
  renderList("prep-list", profileData.preparation);
  renderList("agb-list", profileData.agb);
  configureCtas();
}

hydratePage();
