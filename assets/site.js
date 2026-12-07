/* =================================================================
   SITE SETTINGS. Change these and every page updates.
   The brand name and all figures below are placeholders.
   ================================================================= */
const SITE = {
  brand: "Your Brand",            // wordmark, e.g. "Halden"
  tagline: "Research",            // small word beside the wordmark
  email: "coverage@yourdomain.com",
  phone: "+00 000 000 000",
  city: "London · Madrid · New York",
  stats: [                        // home page figures
    ["200+", "Companies under coverage"],
    ["26", "Markets covered"],
    ["1,500+", "Reports published"],
    ["60,000", "Monthly investor readers"]
  ]
};

(() => {
  const page = document.body.dataset.page || "";
  const home = page === "home" ? "" : "index.html";
  const tabs = [
    ["Coverage", home + "#coverage", "coverage"],
    ["Pricing", home + "#pricing", "pricing"],
    ["Standards", home + "#standards", "standards"],
    ["About", home + "#about", "about"],
    ["Research", "research.html", "research"],
    ["Contact", home + "#contact", "contact"]
  ];
  const top = document.getElementById("top");
  if (top) top.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html"><b>${SITE.brand}</b><span>${SITE.tagline}</span></a>
      <ul class="tabs" id="tabs">${tabs.map(t => `<li><a href="${t[1]}" class="${page === t[2] ? "on" : ""}">${t[0]}</a></li>`).join("")}</ul>
      <div class="top-cta">
        <a class="btn btn-o btn-sm" href="media.html">Watch</a>
        <a class="btn btn-w btn-sm" href="${home}#contact">Request coverage</a>
      </div>
      <button class="menu" id="menu" aria-label="Open menu">☰</button>
    </div>`;
  const foot = document.getElementById("foot");
  if (foot) foot.innerHTML = `
    <div class="wrap">
      <div class="fgrid">
        <div>
          <a class="brand" href="index.html"><b>${SITE.brand}</b><span>${SITE.tagline}</span></a>
          <p style="margin-top:16px;max-width:340px">Independent equity research on listed and private companies the market overlooks.</p>
          <p style="margin-top:16px">${SITE.city}</p>
        </div>
        <div><h5>Research</h5><a href="research.html">Reports</a><a href="companies.html">Companies</a><a href="media.html">Videos &amp; articles</a></div>
        <div><h5>Firm</h5><a href="${home}#coverage">Coverage</a><a href="${home}#pricing">Pricing</a><a href="${home}#standards">Standards</a><a href="${home}#about">About</a></div>
        <div><h5>Contact</h5><a href="mailto:${SITE.email}">${SITE.email}</a><a href="tel:${SITE.phone.replace(/\s/g, "")}">${SITE.phone}</a><a href="${home}#contact">Request coverage</a></div>
      </div>
      <div class="legal-line">
        <span>© ${new Date().getFullYear()} ${SITE.brand} ${SITE.tagline}</span>
        <span>Company-sponsored research for information only. Not investment advice. <a href="disclosures.html">Disclosures</a></span>
      </div>
    </div>`;
  document.title = document.title.replace("{brand}", SITE.brand + " " + SITE.tagline);
  const menu = document.getElementById("menu");
  if (menu) menu.onclick = () => document.getElementById("tabs").classList.toggle("open");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
  if (location.search.includes("static")) document.querySelectorAll(".rv").forEach(el => el.classList.add("in"));
  else document.querySelectorAll(".rv").forEach(el => io.observe(el));
})();

/* small helpers shared by the research pages */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = d => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const qs = k => new URLSearchParams(location.search).get(k);
function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.style.display = "block"; clearTimeout(t._h); t._h = setTimeout(() => t.style.display = "none", 3200);
}
function spark(seed, w = 300, h = 120, stroke = "#fff") {
  let v = 50, pts = [];
  const r = rng(seed);
  for (let i = 0; i < 40; i++) { v = Math.max(10, Math.min(95, v + (r() - .42) * 9)); pts.push([i * w / 39, h - v * h / 100]); }
  const d = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d} L${w} ${h} L0 ${h}Z" fill="${stroke}" opacity=".12"/><path d="${d}" fill="none" stroke="${stroke}" stroke-width="1.6"/></svg>`;
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
