/* ============================================================
   BRAND SETTINGS — change these and the whole site updates.
   The brand name is a placeholder until one is chosen.
   ============================================================ */
const SITE = {
  brand: "Your Brand Research",   // <- replace with the real name
  initials: "YB",                  // <- two letters shown in the logo
  email: "hello@yourdomain.com",   // <- replace with the real inbox
  bookingLink: "mailto:hello@yourdomain.com?subject=Free%20coverage%20spot" // <- e.g. a Calendly link
};

document.querySelectorAll("[data-brand]").forEach(el => el.textContent = SITE.brand);
document.querySelectorAll("[data-initials]").forEach(el => el.textContent = SITE.initials);
document.querySelectorAll("[data-email]").forEach(el => { el.textContent = SITE.email; el.href = "mailto:" + SITE.email; });
document.querySelectorAll("[data-book]").forEach(el => el.href = SITE.bookingLink);
document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
if (document.title.includes("{brand}")) document.title = document.title.replace("{brand}", SITE.brand);

/* mobile menu */
const burger = document.querySelector(".burger");
if (burger) burger.addEventListener("click", () => document.querySelector(".tabs").classList.toggle("open"));
document.querySelectorAll(".tabs a").forEach(a => a.addEventListener("click", () => document.querySelector(".tabs").classList.remove("open")));

/* fade-in on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
if (location.search.includes("static")) document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
else document.querySelectorAll(".reveal").forEach(el => io.observe(el));
