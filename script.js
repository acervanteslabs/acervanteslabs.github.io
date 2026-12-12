/* ============ SETTINGS ============ */
const ORCID_ID = "0009-0004-7613-4467";  // ORCID iD
const MAX_PUBLICATIONS = 10;             // how many recent works to show
// PubMed pages for the "Article" label, keyed by DOI (lowercase).
// Works whose ORCID record already includes a PMID are linked automatically.
const PUBMED_LINKS = {
  "10.33393/aop.2026.3894": "https://pubmed.ncbi.nlm.nih.gov/43116117/"
};
/* ================================== */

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

const TYPE_LABELS = {
  "journal-article": "Article",
  "conference-paper": "Conference",
  "book-chapter": "Book chapter",
  "book": "Book",
  "preprint": "Preprint",
  "dissertation-thesis": "Thesis",
  "report": "Report",
  "data-set": "Dataset",
  "software": "Software"
};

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
  return pmid ? "https://pubmed.ncbi.nlm.nih.gov/" + pmid["external-id-value"].trim() + "/" : "";
}

function workLink(summary) {
  const ids = summary["external-ids"]?.["external-id"] || [];
  const doi = ids.find(x => x["external-id-type"] === "doi");
  if (doi) {
    const value = doi["external-id-value"].replace(/^https?:\/\/(dx\.)?doi\.org\//i, "");
    return { label: "DOI", url: "https://doi.org/" + value };
  }
  const withUrl = ids.find(x => x["external-id-url"]?.value);
  if (withUrl) return { label: "Link", url: withUrl["external-id-url"].value };
  if (summary.url?.value) return { label: "Link", url: summary.url.value };
  return null;
}

async function loadPublications() {
  const list = document.getElementById("pub-list");
  try {
    const res = await fetch(`https://pub.orcid.org/v3.0/${ORCID_ID}/works`, {
      headers: { Accept: "application/json" }
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();

    // One entry per work (ORCID groups duplicates from different sources)
    const works = (data.group || []).map(g => {
      const s = g["work-summary"][0];
      const d = s["publication-date"] || {};
      return {
        title: s.title?.title?.value || "Untitled",
        venue: s["journal-title"]?.value || "",
        type: TYPE_LABELS[s.type] || "",
        year: d.year?.value || "",
        month: d.month?.value || "00",
        link: workLink(s),
        pubmed: pubmedLink(s)
      };
    })
    .sort((a, b) => (b.year + b.month).localeCompare(a.year + a.month))
    .slice(0, MAX_PUBLICATIONS);

    if (!works.length) {
      list.innerHTML = '<p class="pub-status">No publications found on ORCID yet.</p>';
      return;
    }

    let html = "", currentYear = null;
    for (const w of works) {
      const y = w.year || "Undated";
      if (y !== currentYear) {
        html += `<p class="pub-year">${esc(y)}</p>`;
        currentYear = y;
      }
      const actions = [
        w.pubmed ? `<a class="pub-action" href="${esc(w.pubmed)}" target="_blank" rel="noopener" title="View on PubMed" aria-label="View on PubMed"><i class="ai ai-pubmed"></i></a>` : "",
        w.link ? `<a class="pub-action doi" href="${esc(w.link.url)}" target="_blank" rel="noopener" title="${w.link.label === "DOI" ? "Open DOI" : "Open link"}" aria-label="${w.link.label}">${w.link.label}</a>` : ""
      ].join("");
      html += `<div class="pub${actions ? " has-actions" : ""}">
        ${actions ? `<div class="pub-actions">${actions}</div>` : ""}
        <div class="pub-body">
          <div class="pub-title">${esc(w.title)}</div>
          ${w.venue ? `<div class="pub-venue">${esc(w.venue)}</div>` : ""}
          ${w.type ? `<div class="pub-links"><span class="tag type">${esc(w.type)}</span></div>` : ""}
        </div>
      </div>`;
    }
    list.innerHTML = html;
    list.querySelectorAll(".pub").forEach(el => el.dataset.stagger = "");
    reveal(list.querySelectorAll(".pub"));
  } catch (err) {
    console.error("ORCID:", err);
    list.innerHTML = `<p class="pub-status">Publications could not be loaded right now.
      Please see my <a href="${orcidUrl}" target="_blank" rel="noopener">ORCID profile</a>.</p>`;
  }
}

loadPublications();
