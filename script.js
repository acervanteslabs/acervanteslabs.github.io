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
    "footer.stats": "Anonymous, cookie-free visit statistics",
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
    "hero.bio": 'Soy profesor e investigador en el Departamento de Fisioterapia de la Facultad de Ciencias de la Salud de la Universidad de Deusto, y miembro del equipo de investigación <a href="https://portalinvestigacion.deusto.es/grupos/62975/detalle" target="_blank" rel="noopener"><strong>Deusto Physical TherapIker</strong></a>.',
    "research.title": "Líneas de investigación",
    "research.lead": "Mi investigación se centra en el dolor cervical crónico y en cómo el cerebro procesa el dolor, utilizando técnicas de neuroimagen y neurofisiología para comprender mejor esta condición y orientar el tratamiento de fisioterapia.",
    "research.neck.title": "Dolor cervical",
    "research.neck.text": "Valoración y abordaje fisioterapéutico de las personas con dolor cervical crónico, y mecanismos que explican su persistencia.",
    "research.eeg.text": "Electroencefalografía y espectroscopía funcional de infrarrojo cercano para estudiar la actividad cerebral relacionada con el dolor y su respuesta al tratamiento.",
    "pubs.title": "Últimas publicaciones",
    "pubs.source": "Actualizado automáticamente desde mi registro de ORCID",
    "pubs.loading": "Cargando publicaciones…",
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
    "footer.stats": "Estadísticas de visitas anónimas, sin cookies",
    "studies.title": "Participa en nuestros estudios",
    "studies.sub": "Estudios en marcha en la Universidad de Deusto (Donostia-San Sebastián). Pulsa en un estudio para inscribirte.",
    "studies.prev": "Estudio anterior",
    "studies.next": "Estudio siguiente",
    "studies.dot": "Estudio",
    "studies.cta": "Inscribirme",
    "study1.title": "Estudio sobre dolor en personas sanas",
    "study1.text": "Buscamos personas sanas, sin dolor, que quieran participar.",
    "study1.alt": "Buscamos personas sanas para participar en un estudio sobre dolor",
    "study2.title": "Dolor cervical y realidad virtual",
    "study2.text": "Buscamos personas con dolor cervical para un estudio con realidad virtual.",
    "study2.alt": "Buscamos personas con dolor cervical para participar en un estudio con realidad virtual",
    "types": {
      "journal-article": "Artículo", "conference-paper": "Congreso", "book-chapter": "Capítulo de libro",
      "book": "Libro", "preprint": "Preprint", "dissertation-thesis": "Tesis",
      "report": "Informe", "data-set": "Datos", "software": "Software"
    }
  },
  eu: {
    "doc.title": "Ander Cervantes-Benítez · Fisioterapia ikertzailea",
    "nav.research": "Ikerketa",
    "nav.publications": "Argitalpenak",
    "nav.contact": "Kontaktua",
    "photo.alt": "Ander Cervantes-Benítezen argazkia",
    "hero.role": "<strong>Irakasle eta ikertzailea</strong> · Fisioterapia Saila · Deustuko Unibertsitatea",
    "hero.bio": 'Deustuko Unibertsitateko Osasun Zientzien Fakultateko Fisioterapia Saileko irakasle eta ikertzailea naiz, eta <a href="https://portalinvestigacion.deusto.es/grupos/62975/detalle" target="_blank" rel="noopener"><strong>Deusto Physical TherapIker</strong></a> ikerketa-taldeko kidea.',
    "research.title": "Ikerketa-ildoak",
    "research.lead": "Nire ikerketa lepoko min kronikoan eta garunak mina nola prozesatzen duen aztertzean oinarritzen da. Neuroirudi- eta neurofisiologia-teknikak erabiltzen ditut egoera hau hobeto ulertzeko eta fisioterapia-tratamendua bideratzeko.",
    "research.neck.title": "Lepoko mina",
    "research.neck.text": "Lepoko min kronikoa duten pertsonen balorazioa eta fisioterapia-tratamendua, eta minaren kronifikazioaren atzean dauden mekanismoak.",
    "research.eeg.text": "Elektroentzefalografia eta infragorri hurbileko espektroskopia funtzionala, minarekin lotutako garun-jarduera eta tratamenduarekiko erantzuna aztertzeko.",
    "pubs.title": "Azken argitalpenak",
    "pubs.source": "ORCID erregistrotik automatikoki eguneratua",
    "pubs.loading": "Argitalpenak kargatzen…",
    "pubs.none": "Oraindik ez dago argitalpenik ORCIDen.",
    "pubs.error": "Ezin izan dira argitalpenak kargatu une honetan. Kontsultatu nire",
    "pubs.errorLink": "ORCID profila",
    "pubs.undated": "Datarik gabe",
    "pubs.pubmed": "Ikusi PubMed-en",
    "pubs.doi": "Ireki DOIa",
    "pubs.link": "Ireki esteka",
    "contact.title": "Kontaktua",
    "contact.address": "Osasun Zientzien Fakultatea, Deustuko Unibertsitatea<br>Donostia-San Sebastián",
    "contact.mapHint": "Ikusi Google Maps-en",
    "contact.mapTitle": "Ireki Google Maps-en",
    "footer.source": "Argitalpenak ORCIDetik hartuak",
    "footer.stats": "Bisiten estatistika anonimoak, cookierik gabe",
    "studies.title": "Parte hartu gure ikerketetan",
    "studies.sub": "Deustuko Unibertsitatean (Donostia-San Sebastián) martxan dauden ikerketak. Sakatu ikerketa batean izena emateko.",
    "studies.prev": "Aurreko ikerketa",
    "studies.next": "Hurrengo ikerketa",
    "studies.dot": "Ikerketa",
    "studies.cta": "Izena eman",
    "study1.title": "Minari buruzko ikerketa pertsona osasuntsuekin",
    "study1.text": "Parte hartu nahi duten pertsona osasuntsuak bilatzen ari gara.",
    "study1.alt": "Pertsona osasuntsuak bilatzen ari gara minari buruzko ikerketa batean parte hartzeko",
    "study2.title": "Lepoko mina eta errealitate birtuala",
    "study2.text": "Lepoko mina duten pertsonak bilatzen ari gara errealitate birtualeko ikerketa baterako.",
    "study2.alt": "Lepoko mina duten pertsonak bilatzen ari gara errealitate birtualeko ikerketa batean parte hartzeko",
    "types": {
      "journal-article": "Artikulua", "conference-paper": "Biltzarra", "book-chapter": "Liburu-kapitulua",
      "book": "Liburua", "preprint": "Preprinta", "dissertation-thesis": "Tesia",
      "report": "Txostena", "data-set": "Datuak", "software": "Softwarea"
    }
  }
};

const LANGS = ["es", "eu", "en"];
let lang = LANGS.includes(document.documentElement.lang) ? document.documentElement.lang : "en";
// Fallback order: chosen language → Spanish → English
const t = key => I18N[lang][key] ?? I18N.es[key] ?? I18N.en[key] ?? "";

function applyLanguage(newLang, remember) {
  lang = LANGS.includes(newLang) ? newLang : "en";
  document.documentElement.lang = lang;
  document.title = t("doc.title");
  document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-alt]").forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
  document.querySelectorAll(".studies-dots button").forEach((b, i) => b.setAttribute("aria-label", t("studies.dot") + " " + (i + 1)));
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
    b.type = "button"; b.setAttribute("aria-label", t("studies.dot") + " " + (i + 1));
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
["orcid-link"].forEach(id => {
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
