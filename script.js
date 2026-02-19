/* ===============================
   Jayesh Patil — Portfolio JS
=============================== */

const $ = (q) => document.querySelector(q);
const $$ = (q) => document.querySelectorAll(q);

// Year
$("#year").textContent = new Date().getFullYear();


// ------------------ THEME TOGGLE ------------------
const themeToggle = $("#themeToggle");
const themeIcon = $("#themeIcon");

function applyTheme(mode) {
  if (mode === "light") {
    document.body.classList.add("light");
    themeIcon.textContent = "☀️";
  } else {
    document.body.classList.remove("light");
    themeIcon.textContent = "🌙";
  }
}

const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.contains("light");
  const nextTheme = isLight ? "dark" : "light";
  localStorage.setItem("theme", nextTheme);
  applyTheme(nextTheme);
});


// ------------------ MOBILE MENU ------------------
const menuBtn = $("#menuBtn");
const mobileMenu = $("#mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

$$(".m-link").forEach((link) => {
  link.addEventListener("click", () => mobileMenu.classList.remove("open"));
});


// ------------------ TYPING ANIMATION ------------------
const typingEl = $("#typing");

const words = [
  "Frontend Developer",
  "React Learner",
  "Python Programmer",
  "Full-Stack Aspirant",
  "TY BSc (CS) Student"
];

let w = 0;
let c = 0;
let deleting = false;

function typeLoop() {
  const word = words[w];

  if (!deleting) {
    typingEl.textContent = word.slice(0, c++);
    if (c > word.length) {
      deleting = true;
      setTimeout(typeLoop, 900);
      return;
    }
  } else {
    typingEl.textContent = word.slice(0, c--);
    if (c < 0) {
      deleting = false;
      w = (w + 1) % words.length;
      c = 0;
    }
  }

  setTimeout(typeLoop, deleting ? 45 : 70);
}
typeLoop();


// ------------------ SCROLL REVEAL ------------------
const reveals = $$(".reveal");

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.14 }
);

reveals.forEach((el) => io.observe(el));


// ------------------ SKILL BAR ANIMATION ------------------
const skillCards = $$(".skill-card");

const skillIO = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;

      const card = e.target;
      const level = card.getAttribute("data-level") || "60";
      const bar = card.querySelector(".bar span");

      if (bar) bar.style.width = `${level}%`;

      skillIO.unobserve(card);
    });
  },
  { threshold: 0.2 }
);

skillCards.forEach((card) => skillIO.observe(card));


// ------------------ ACTIVE NAV LINK ------------------
const sections = $$("section[id]");
const navLinks = $$(".nav-link");

function setActiveLink() {
  const scrollY = window.pageYOffset;

  sections.forEach((sec) => {
    const height = sec.offsetHeight;
    const top = sec.offsetTop - 140;
    const id = sec.getAttribute("id");

    if (scrollY > top && scrollY <= top + height) {
      navLinks.forEach((a) => a.classList.remove("active"));
      const active = document.querySelector(`.nav-link[href="#${id}"]`);
      if (active) active.classList.add("active");
    }
  });
}
window.addEventListener("scroll", setActiveLink);


// ------------------ TOP PROGRESS BAR ------------------
const progress = $("#progress");

function updateProgress() {
  const h = document.documentElement;
  const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  progress.style.width = `${scrolled}%`;
}
window.addEventListener("scroll", updateProgress);


// ------------------ BACK TO TOP ------------------
const toTop = $("#toTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 600) toTop.style.display = "inline-flex";
  else toTop.style.display = "none";
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


// ------------------ CERTIFICATE MODAL ------------------
const certModal = $("#certModal");
const certViewer = $("#certViewer");
const closeCert = $("#closeCert");

function closeCertificate() {
  certModal.style.display = "none";
  certViewer.innerHTML = "";
  certModal.setAttribute("aria-hidden", "true");
}

function openCertificate(filePath, type) {
  certModal.style.display = "flex";
  certModal.setAttribute("aria-hidden", "false");

  if (type === "image") {
    certViewer.innerHTML = `<img src="${filePath}" alt="Certificate">`;
  }

  if (type === "pdf") {
    certViewer.innerHTML = `<iframe src="${filePath}" title="Certificate PDF"></iframe>`;
  }
}

$$(".view-cert").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filePath = btn.getAttribute("data-file");
    const type = btn.getAttribute("data-type");
    openCertificate(filePath, type);
  });
});

closeCert.addEventListener("click", closeCertificate);

certModal.addEventListener("click", (e) => {
  if (e.target === certModal) closeCertificate();
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCertificate();
});


// ------------------ CONTACT FORM DEMO ------------------
const contactForm = $("#contactForm");
const formMsg = $("#formMsg");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  formMsg.textContent = "✅ Message saved (demo). Add backend later to receive emails.";
  contactForm.reset();

  setTimeout(() => {
    formMsg.textContent = "";
  }, 3500);
});
