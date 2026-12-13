/* ============ SETTINGS ============ */
const ORCID_ID = "0009-0004-7613-4467";  // ORCID iD
const MAX_PUBLICATIONS = 10;             // how many recent works to show
// PubMed pages for the "Article" label, keyed by DOI (lowercase).
// Works whose ORCID record already includes a PMID are linked automatically.
const PUBMED_LINKS = {
  "10.33393/aop.2026.3894": "https://pubmed.ncbi.nlm.nih.gov/43116117/"
};
/* ================================== */

/* ============ LANGUAGES (ES / EN) ============ */
const I18N = {
  en: {
    "doc.title": "Ander Cervantes-Benítez · Physiotherapy Researcher",
    "nav.research": "Research",
    "nav.publications": "Publications",
    "nav.contact": "Contact",
    "photo.alt": "Photo of Ander Cervantes-Benítez",
    "hero.role": "<strong>Lecturer &amp; Researcher</strong> · Physical Therapy Department · University of Deusto",
    "hero.bio": 'I am a full-time lecturer and researcher in the Physical Therapy Department at the Faculty of Health Sciences, University of Deusto, and a member of the <a href="https://portalinvestigacion.deusto.es/grupos/62975/detalle" target="_blank" rel="noopener"><strong>Deusto Physical TherapIker</strong></a> research team.',
    "research.title": "Research interests",
    "research.lead": "My research focuses on chronic neck pain and on how the brain processes pain, using neuroimaging and neurophysiological techniques to better understand this condition and to inform physiotherapy treatment.",
    "research.neck.title": "Neck pain",
    "research.neck.text": "Assessment and physiotherapy management of people with chronic neck pain, and the mechanisms behind its persistence.",
    "research.eeg.text": "Electroencephalography and functional near-infrared spectroscopy to study brain activity related to pain and its response to treatment.",
    "pubs.title": "Latest publications",
    "pubs.source": "Updated automatically from my ORCID record",
    "pubs.loading": "Loading publications…",
    "pubs.full": "Full list on",
    "pubs.and": "and",
    "pubs.none": "No publications found on ORCID yet.",
    "pubs.error": "Publications could not be loaded right now. Please see my",
    "pubs.errorLink": "ORCID profile",
    "pubs.undated": "Undated",
    "pubs.pubmed": "View on PubMed",
    "pubs.doi": "Open DOI",
    "pubs.link": "Open link",
    "contact.title": "Contact",
    "contact.address": "Faculty of Health Sciences, University of Deusto<br>Donostia-San Sebastián",
    "contact.mapHint": "View on Google Maps",
    "contact.mapTitle": "Open in Google Maps",
    "footer.source": "Publications sourced from ORCID",
    "types": {
      "journal-article": "Article", "conference-paper": "Conference", "book-chapter": "Book chapter",
      "book": "Book", "preprint": "Preprint", "dissertation-thesis": "Thesis",
      "report": "Report", "data-set": "Dataset", "software": "Software"
    }
  },
  es: {
    "doc.title": "Ander Cervantes-Benítez · Investigador en Fisioterapia",
    "nav.research": "Investigación",
    "nav.publications": "Publicaciones",
    "nav.contact": "Contacto",
    "photo.alt": "Foto de Ander Cervantes-Benítez",
    "hero.role": "<strong>Profesor e investigador</strong> · Departamento de Fisioterapia · Universidad de Deusto",
    "hero.bio": 'Soy profesor e investigador a tiempo completo en el Departamento de Fisioterapia de la Facultad de Ciencias de la Salud de la Universidad de Deusto, y miembro del equipo de investigación <a href="https://portalinvestigacion.deusto.es/grupos/62975/detalle" target="_blank" rel="noopener"><strong>Deusto Physical TherapIker</strong></a>.',
    "research.title": "Líneas de investigación",
    "research.lead": "Mi investigación se centra en el dolor cervical crónico y en cómo el cerebro procesa el dolor, utilizando técnicas de neuroimagen y neurofisiología para comprender mejor esta condición y orientar el tratamiento de fisioterapia.",
    "research.neck.title": "Dolor cervical",
    "research.neck.text": "Valoración y abordaje fisioterapéutico de las personas con dolor cervical crónico, y mecanismos que explican su persistencia.",
    "research.eeg.text": "Electroencefalografía y espectroscopía funcional de infrarrojo cercano para estudiar la actividad cerebral relacionada con el dolor y su respuesta al tratamiento.",
    "pubs.title": "Últimas publicaciones",
    "pubs.source": "Actualizado automáticamente desde mi registro de ORCID",
    "pubs.loading": "Cargando publicaciones…",
    "pubs.full": "Lista completa en",
    "pubs.and": "y",
    "pubs.none": "Todavía no hay publicaciones en ORCID.",
    "pubs.error": "No se han podido cargar las publicaciones en este momento. Puedes consultarlas en mi",
    "pubs.errorLink": "perfil de ORCID",
    "pubs.undated": "Sin fecha",
    "pubs.pubmed": "Ver en PubMed",
    "pubs.doi": "Abrir DOI",
    "pubs.link": "Abrir enlace",
    "contact.title": "Contacto",
    "contact.address": "Facultad de Ciencias de la Salud, Universidad de Deusto<br>Donostia-San Sebastián",
    "contact.mapHint": "Ver en Google Maps",
    "contact.mapTitle": "Abrir en Google Maps",
    "footer.source": "Publicaciones obtenidas de ORCID",
    "types": {
      "journal-article": "Artículo", "conference-paper": "Congreso", "book-chapter": "Capítulo de libro",
      "book": "Libro", "preprint": "Preprint", "dissertation-thesis": "Tesis",
      "report": "Informe", "data-set": "Datos", "software": "Software"
    }
  }
};

let lang = document.documentElement.lang === "es" ? "es" : "en";
const t = key => I18N[lang][key] ?? I18N.en[key] ?? "";

function applyLanguage(newLang, remember) {
  lang = newLang === "es" ? "es" : "en";
  document.documentElement.lang = lang;
  document.title = t("doc.title");
  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll(".lang-switch button").forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  if (remember) { try { localStorage.setItem("lang", lang); } catch (e) {} }
  renderPublications();
}

document.querySelectorAll(".lang-switch button").forEach(b =>
  b.addEventListener("click", () => applyLanguage(b.dataset.lang, true)));

/* ============ ONGOING STUDIES CAROUSEL ============ */
(function () {
  const track = document.querySelector(".studies-track");
  if (!track) return;
  const slides = [...track.querySelectorAll(".study")];
  if (slides.length < 2) return;  // one study: no arrows or dots needed
  track.classList.add("multi");
  const section = track.closest("section");
  const nav = section.querySelector(".studies-nav");
  const dotsBox = section.querySelector(".studies-dots");
  const prev = section.querySelector(".studies-btn.prev");
  const next = section.querySelector(".studies-btn.next");
  nav.hidden = false; dotsBox.hidden = false;
  const dots = slides.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("aria-label", "Estudio " + (i + 1));
    b.addEventListener("click", () => go(i));
    dotsBox.appendChild(b); return b;
  });
  const current = () => {
    const x = track.scrollLeft;
    let best = 0, dist = Infinity;
    slides.forEach((s, i) => { const d = Math.abs(s.offsetLeft - track.offsetLeft - x); if (d < dist) { dist = d; best = i; } });
    return best;
  };
  const go = i => track.scrollTo({ left: slides[Math.max(0, Math.min(i, slides.length - 1))].offsetLeft - track.offsetLeft });
  const update = () => {
    const i = current();
    dots.forEach((d, k) => d.setAttribute("aria-current", String(k === i)));
    prev.disabled = i === 0; next.disabled = i === slides.length - 1;
  };
  prev.addEventListener("click", () => go(current() - 1));
  next.addEventListener("click", () => go(current() + 1));
  track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  update();
})();

/* Scroll reveal (only animates on phones; see CSS) */
const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" })
  : null;
function reveal(elements) {
  elements.forEach((el, i) => {
    el.classList.add("reveal");
    if (el.dataset.stagger !== undefined) el.style.setProperty("--delay", (i % 4) * 0.08 + "s");
    revealObserver ? revealObserver.observe(el) : el.classList.add("in");
  });
}
reveal(document.querySelectorAll(".hero, section"));
document.querySelectorAll(".cards .card, .contact-item").forEach(el => el.dataset.stagger = "");
reveal(document.querySelectorAll(".cards .card"));
reveal(document.querySelectorAll(".contact-item"));

const orcidUrl = "https://orcid.org/" + ORCID_ID;
["orcid-link", "orcid-link-2"].forEach(id => {
  const a = document.getElementById(id);
  a.href = orcidUrl;
});
document.getElementById("year").textContent = new Date().getFullYear();

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function cleanDoi(summary) {
  const ids = summary["external-ids"]?.["external-id"] || [];
  const doi = ids.find(x => x["external-id-type"] === "doi");
  return doi ? doi["external-id-value"].replace(/^https?:\/\/(dx\.)?doi\.org\//i, "").trim().toLowerCase() : "";
}

function pubmedLink(summary) {
  const doi = cleanDoi(summary);
  if (doi && PUBMED_LINKS[doi]) return PUBMED_LINKS[doi];
  const ids = summary["external-ids"]?.["external-id"] || [];
  const pmid = ids.find(x => x["external-id-type"] === "pmid");
  const id = pmid ? pmid["external-id-value"].trim() : "";
  return /^\d+$/.test(id) ? "https://pubmed.ncbi.nlm.nih.gov/" + id + "/" : "";
}

// Only http(s) links are allowed (blocks "javascript:" and other schemes from external data)
function safeUrl(u) {
  try {
    const url = new URL(String(u || "").trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch (e) { return ""; }
}

function workLink(summary) {
  const ids = summary["external-ids"]?.["external-id"] || [];
  const doi = ids.find(x => x["external-id-type"] === "doi");
  if (doi) {
    const value = doi["external-id-value"].replace(/^https?:\/\/(dx\.)?doi\.org\//i, "");
    return { label: "DOI", url: "https://doi.org/" + encodeURI(value.trim()) };
  }
  const withUrl = ids.find(x => x["external-id-url"]?.value);
  const extUrl = withUrl && safeUrl(withUrl["external-id-url"].value);
  if (extUrl) return { label: "Link", url: extUrl };
  const ownUrl = safeUrl(summary.url?.value);
  if (ownUrl) return { label: "Link", url: ownUrl };
  return null;
}

// Publication state: null = loading, [] = none, "error" = failed
let works = null;

async function loadPublications() {
  try {
    const res = await fetch(`https://pub.orcid.org/v3.0/${ORCID_ID}/works`, {
      headers: { Accept: "application/json" }
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();

    // One entry per work (ORCID groups duplicates from different sources)
    works = (data.group || []).map(g => {
      const s = g["work-summary"][0];
      const d = s["publication-date"] || {};
      return {
        title: s.title?.title?.value || "Untitled",
        venue: s["journal-title"]?.value || "",
        type: s.type || "",
        year: d.year?.value || "",
        month: d.month?.value || "00",
        link: workLink(s),
        pubmed: pubmedLink(s)
      };
    })
    .sort((a, b) => (b.year + b.month).localeCompare(a.year + a.month))
    .slice(0, MAX_PUBLICATIONS);
  } catch (err) {
    console.error("ORCID:", err);
    works = "error";
  }
  renderPublications(true);
}

function renderPublications(animate) {
  const list = document.getElementById("pub-list");
  if (works === null) return;  // still loading: the loading text is translated by applyLanguage
  if (works === "error") {
    list.innerHTML = `<p class="pub-status">${esc(t("pubs.error"))}
      <a href="${orcidUrl}" target="_blank" rel="noopener">${esc(t("pubs.errorLink"))}</a>.</p>`;
    return;
  }
  if (!works.length) {
    list.innerHTML = `<p class="pub-status">${esc(t("pubs.none"))}</p>`;
    return;
  }
  const types = t("types");
  let html = "", currentYear = null;
  for (const w of works) {
    const y = w.year || t("pubs.undated");
    if (y !== currentYear) {
      html += `<p class="pub-year">${esc(y)}</p>`;
      currentYear = y;
    }
    const typeLabel = types[w.type] || "";
    const actions = [
      w.pubmed ? `<a class="pub-action" href="${esc(w.pubmed)}" target="_blank" rel="noopener" title="${esc(t("pubs.pubmed"))}" aria-label="${esc(t("pubs.pubmed"))}"><i class="ai ai-pubmed"></i></a>` : "",
      w.link ? `<a class="pub-action doi" href="${esc(w.link.url)}" target="_blank" rel="noopener" title="${esc(t(w.link.label === "DOI" ? "pubs.doi" : "pubs.link"))}" aria-label="${esc(w.link.label)}">${esc(w.link.label)}</a>` : ""
    ].join("");
    html += `<div class="pub${actions ? " has-actions" : ""}">
      ${actions ? `<div class="pub-actions">${actions}</div>` : ""}
      <div class="pub-body">
        <div class="pub-title">${esc(w.title)}</div>
        ${w.venue ? `<div class="pub-venue">${esc(w.venue)}</div>` : ""}
        ${typeLabel ? `<div class="pub-links"><span class="tag type">${esc(typeLabel)}</span></div>` : ""}
      </div>
    </div>`;
  }
  list.innerHTML = html;
  if (animate) {
    list.querySelectorAll(".pub").forEach(el => el.dataset.stagger = "");
    reveal(list.querySelectorAll(".pub"));
  }
}

applyLanguage(lang, false);
loadPublications();
