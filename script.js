/* =====================================================
   PORTFOLIO SCRIPT  -  Tushar Birla
   Everything here is plain JavaScript (no libraries).
   Sections:
     1. Settings you can edit
     2. Dark / light theme toggle
     3. Mobile hamburger menu
     4. Typing effect
     5. Scroll reveal animation
     6. Active navigation highlighting
     7. Back-to-top button + navbar shadow
     8. Resume (download, preview, placeholder)
     9. Contact form (mailto fallback)
    10. Footer year
   ===================================================== */

/* ---------- 1. SETTINGS YOU CAN EDIT ---------- */
const RESUME_PATH = "assets/resume.pdf"; // where your resume PDF lives
const RESUME_AVAILABLE = false;          // set to true after you add assets/resume.pdf (see README)
const CONTACT_EMAIL = "birlatushar2@gmail.com";
const TYPING_WORDS = ["Aspiring Software Developer", "CSBS Student", "Tech Enthusiast"];

/* Small helper: shorter way to find one element */
const $ = (selector) => document.querySelector(selector);

/* ---------- 2. DARK / LIGHT THEME TOGGLE ---------- */
const themeToggle = $("#themeToggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  // The sun/moon icon switches automatically in CSS based on data-theme
  try { localStorage.setItem("theme", theme); } catch (e) { /* storage may be blocked; ignore */ }
}

// Save/apply the theme when the page first loads
applyTheme(document.documentElement.getAttribute("data-theme") || "light");

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

/* ---------- 3. MOBILE HAMBURGER MENU ---------- */
const menuBtn = $("#menuBtn");
const navLinks = $("#navLinks");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  // The bars/close icon switches automatically in CSS based on aria-expanded
}

menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
// Close the menu after tapping a link
navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

/* ---------- 4. TYPING EFFECT ---------- */
const typedEl = $("#typed");
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const word = TYPING_WORDS[wordIndex];
  // Add or remove one letter at a time
  charIndex += deleting ? -1 : 1;
  typedEl.textContent = word.slice(0, charIndex);

  let delay = deleting ? 45 : 90;
  if (!deleting && charIndex === word.length) {
    delay = 1400;       // pause when the word is complete
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;   // move on to the next word
    wordIndex = (wordIndex + 1) % TYPING_WORDS.length;
    delay = 350;
  }
  setTimeout(typeLoop, delay);
}

// If the visitor prefers reduced motion, just show the first phrase without animating
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typedEl.textContent = TYPING_WORDS[0];
} else {
  typeLoop();
}

/* ---------- 5. SCROLL REVEAL ANIMATION ---------- */
// IntersectionObserver tells us when an element enters the screen
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
} else {
  // Very old browsers: just show everything
  revealItems.forEach((el) => el.classList.add("visible"));
}

/* ---------- 6. ACTIVE NAVIGATION HIGHLIGHTING ---------- */
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-link");

function highlightNav() {
  // A section counts as "current" once its top passes this line (a bit below the navbar)
  const line = window.scrollY + window.innerHeight * 0.35;
  let currentId = sections[0].id;
  sections.forEach((section) => {
    if (section.offsetTop <= line) currentId = section.id;
  });
  // If we've reached the very bottom of the page, highlight the last section
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
    currentId = sections[sections.length - 1].id;
  }
  navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + currentId));
}

/* ---------- 7. BACK-TO-TOP BUTTON ---------- */
const backTop = $("#backTop");
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

function onScroll() {
  highlightNav();
  backTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- 8. RESUME ---------- */
const toast = $("#toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
}

// Works out whether the PDF exists.
// On a real web server (http/https, e.g. GitHub Pages) we check automatically.
// When opening index.html directly from your computer (file://) browsers block that
// check, so we use the RESUME_AVAILABLE setting at the top of this file instead.
async function resumeExists() {
  if (location.protocol === "http:" || location.protocol === "https:") {
    try {
      const response = await fetch(RESUME_PATH, { method: "HEAD", cache: "no-store" });
      const type = response.headers.get("content-type") || "";
      // Some hosts return an HTML 404 page with status 200, so check the type as well
      return response.ok && !type.includes("text/html");
    } catch (e) {
      return false;
    }
  }
  return RESUME_AVAILABLE;
}

const resumeLinks = document.querySelectorAll("[data-resume-link]");
const previewBtn = $("#previewBtn");
const previewLabel = $("#previewLabel");
const resumePreview = $("#resumePreview");
const pdfHolder = $("#pdfHolder");
const placeholder = $("#resumePlaceholder");

// Download buttons: if there is no PDF yet, show a friendly message instead of a broken download
resumeLinks.forEach((link) => {
  link.addEventListener("click", async (event) => {
    event.preventDefault();
    if (await resumeExists()) {
      // Create a temporary link so the browser downloads the file
      const temp = document.createElement("a");
      temp.href = RESUME_PATH;
      temp.download = "Tushar_Birla_Resume.pdf";
      document.body.appendChild(temp);
      temp.click();
      temp.remove();
    } else {
      showToast("My resume isn't uploaded yet. Please check back soon!");
      // From the hero, also take the visitor to the resume section's placeholder
      if (!link.closest("#resume")) location.hash = "#resume";
    }
  });
});

// Preview button: show or hide the embedded PDF viewer
previewBtn.addEventListener("click", async () => {
  const isOpen = !resumePreview.hidden;
  if (isOpen) {
    resumePreview.hidden = true;
    previewLabel.textContent = "Preview Resume";
    return;
  }

  if (await resumeExists()) {
    // Only create the viewer when needed (keeps the page fast)
    if (!pdfHolder.querySelector("iframe")) {
      const frame = document.createElement("iframe");
      frame.src = RESUME_PATH;
      frame.title = "Tushar Birla resume preview";
      frame.loading = "lazy";
      pdfHolder.appendChild(frame);
    }
    placeholder.hidden = true;
  } else {
    pdfHolder.innerHTML = "";
    placeholder.hidden = false;
  }
  resumePreview.hidden = false;
  previewLabel.textContent = "Hide Preview";
});

/* ---------- 9. CONTACT FORM (mailto fallback) ---------- */
const form = $("#contactForm");
const formStatus = $("#formStatus");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const name = $("#name").value.trim();
  const email = $("#email").value.trim();
  const subject = $("#subject").value.trim();
  const message = $("#message").value.trim();

  formStatus.classList.remove("ok");
  if (!name || !email || !subject || !message) {
    formStatus.textContent = "Please fill in all the fields.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formStatus.textContent = "Please enter a valid email address.";
    return;
  }

  // Build a mailto: link. encodeURIComponent makes special characters safe in a URL.
  const body = `Hi Tushar,\n\n${message}\n\nFrom: ${name} (${email})`;
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formStatus.classList.add("ok");
  formStatus.textContent = "Opening your email app... If nothing opens, email me directly at " + CONTACT_EMAIL + ".";
  window.location.href = mailto;
});

/* ---------- 10. FOOTER YEAR ---------- */
$("#year").textContent = new Date().getFullYear();
