/* =========================================================
   OPEN LEDGER · site behaviour
   ---------------------------------------------------------
   EDIT THE LINKS BELOW. Everything else updates itself.
   ========================================================= */

const LINKS = {
  // Your VT Markets affiliate link goes here:
  affiliate: "https://vtm.pro/la5-com/global/BbKsR326",

  // The shareable link to your strategy / copy-trading profile:
  strategy: "https://www.vtmarkets.com/trade-now/?sub1=spid_MTY2NjQwMg%3D%3D&affid=7449194&platform=copytrading&autoCertification=false",

  // Social profiles. Leave empty ("") to hide that link.
  instagram: "",
  x: "",
  tiktok: "",
  youtube: "",
};

// -------- apply links --------
document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.getAttribute("data-link");
  const url = LINKS[key];
  if (!url) {
    el.hidden = true;
    return;
  }
  el.href = url;
  if (key === "instagram" || key === "x" || key === "tiktok" || key === "youtube") {
    el.hidden = false;
  }
});

// -------- guide hub filters --------
const guideTabs = document.querySelector("[data-guide-tabs]");
if (guideTabs) {
  const guideCards = [...document.querySelectorAll("[data-guide]")];
  guideTabs.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    guideTabs.querySelectorAll("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
    const filter = button.dataset.filter;
    guideCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.guide !== filter;
    });
  });
}

// -------- scroll progress --------
const progressBar = document.querySelector(".scroll-progress span");

function updateProgress() {
  if (!progressBar) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  progressBar.style.transform = `scaleX(${ratio})`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

// -------- gentle reveal --------
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealables = document.querySelectorAll(
  ".step-copy, .screen-panel, .spec, .pullquote, .value, .risk-head, .faq-head, .final-inner"
);

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
  );

  revealables.forEach((el) => {
    el.classList.add("will-reveal");
    observer.observe(el);
  });
}

// -------- open guide screenshots at full size --------
document.querySelectorAll(".guide-shot img").forEach((img) => {
  if (img.closest("a")) return;
  const link = document.createElement("a");
  link.href = img.currentSrc || img.src;
  link.target = "_blank";
  link.rel = "noopener";
  link.setAttribute("aria-label", "Open full-size screenshot");
  img.replaceWith(link);
  link.appendChild(img);
});

// -------- footer year --------
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
