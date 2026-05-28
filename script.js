/* =========================================================
   Taylor Family Camping (TFC) — Christina Lake
   script.js · one montage per year (since 2008)
   ========================================================= */

/* ---------------------------------------------------------
   1) SETTINGS YOU EDIT
   --------------------------------------------------------- */

// Family password. (Keep-it-family lock, not real security — it lives in this file.)
const PASSWORD = "campfire2026";

// One entry per year. Each is the week-at-the-lake montage for that summer.
//  • To make a year REAL & playable: paste the Google Drive FILE ID into driveId.
//      Link looks like  https://drive.google.com/file/d/THIS_PART/view  → paste THIS_PART
//  • Leave driveId "" and the year shows as a cozy illustrated "Coming soon" preview.
//  • "note" is an optional caption (e.g. "Grandpa's last trip"). Leave "" if none.
//  • "scene" picks the artwork: "lake", "forest", "campfire", or "canoe".
//  • Add or delete year lines freely — the list builds itself from whatever's here.
const VIDEOS = [
  { year: 2008, scene: "lake",     note: "", driveId: "" },
  { year: 2009, scene: "canoe",    note: "", driveId: "" },
  { year: 2010, scene: "campfire", note: "", driveId: "" },
  { year: 2011, scene: "forest",   note: "", driveId: "" },
  { year: 2012, scene: "lake",     note: "", driveId: "" },
  { year: 2013, scene: "canoe",    note: "", driveId: "" },
  { year: 2014, scene: "campfire", note: "", driveId: "" },
  { year: 2015, scene: "forest",   note: "", driveId: "" },
  { year: 2016, scene: "lake",     note: "", driveId: "" },
  { year: 2017, scene: "canoe",    note: "", driveId: "" },
  { year: 2018, scene: "campfire", note: "", driveId: "" },
  { year: 2019, scene: "forest",   note: "", driveId: "" },
  { year: 2020, scene: "lake",     note: "", driveId: "" },
  { year: 2021, scene: "canoe",    note: "", driveId: "" },
  { year: 2022, scene: "campfire", note: "", driveId: "" },
  { year: 2023, scene: "forest",   note: "", driveId: "" },
  { year: 2024, scene: "lake",     note: "", driveId: "" },
  { year: 2025, scene: "canoe",    note: "", driveId: "" }
];

/* ---------------------------------------------------------
   2) SCENE ARTWORK (placeholder cards)
   --------------------------------------------------------- */
function scene(type, u) {
  const tag = (s) => `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  if (type === "forest") {
    return tag(`
      <defs><linearGradient id="fs${u}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#bcd6a0"/><stop offset="0.55" stop-color="#5f8f63"/><stop offset="1" stop-color="#2c4a36"/>
      </linearGradient></defs>
      <rect width="320" height="180" fill="url(#fs${u})"/>
      <circle cx="240" cy="48" r="20" fill="#fdf3c8" opacity="0.9"/>
      <path d="M0,150 L40,95 L80,150 Z M70,150 L120,80 L170,150 Z M150,150 L205,90 L260,150 Z M240,150 L290,85 L320,135 L320,180 L0,180 Z" fill="#3e6b4a"/>
      <path d="M0,180 L30,120 L60,180 Z M55,180 L100,110 L145,180 Z M135,180 L185,118 L235,180 Z M220,180 L270,112 L320,180 Z" fill="#244033"/>`);
  }
  if (type === "campfire") {
    return tag(`
      <defs>
        <linearGradient id="cs${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2350"/><stop offset="1" stop-color="#3a2f4d"/></linearGradient>
        <radialGradient id="cg${u}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb24d" stop-opacity="0.9"/><stop offset="1" stop-color="#ffb24d" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="320" height="180" fill="url(#cs${u})"/>
      <g fill="#fff"><circle cx="40" cy="30" r="1.4"/><circle cx="90" cy="22" r="1"/><circle cx="150" cy="34" r="1.3"/><circle cx="210" cy="20" r="1"/><circle cx="270" cy="40" r="1.4"/><circle cx="300" cy="24" r="1"/><circle cx="120" cy="48" r="1"/></g>
      <path d="M70,150 L110,86 L150,150 Z" fill="#241d33"/>
      <path d="M110,150 L110,108 L150,150 Z" fill="#15101f"/>
      <ellipse cx="200" cy="150" rx="70" ry="34" fill="url(#cg${u})"/>
      <path d="M200,158 C188,140 210,134 198,118 C214,128 220,146 208,158 Z" fill="#ff8a3c"/>
      <path d="M200,158 C194,146 206,142 200,130 C210,138 210,150 204,158 Z" fill="#ffd36b"/>`);
  }
  if (type === "canoe") {
    return tag(`
      <defs>
        <linearGradient id="ks${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6b97e"/><stop offset="0.5" stop-color="#d97b7a"/><stop offset="1" stop-color="#6a5285"/></linearGradient>
        <linearGradient id="kw${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b6f9c"/><stop offset="1" stop-color="#3c3457"/></linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#ks${u})"/>
      <circle cx="160" cy="74" r="24" fill="#ffe6a8" opacity="0.95"/>
      <rect y="120" width="320" height="60" fill="url(#kw${u})"/>
      <rect x="150" y="120" width="20" height="60" fill="#ffe6a8" opacity="0.22"/>
      <path d="M120,138 q40,22 80,0 q-40,10 -80,0 Z" fill="#241c2e"/>
      <rect x="156" y="118" width="4" height="22" fill="#241c2e"/>
      <circle cx="158" cy="116" r="5" fill="#241c2e"/>
      <line x1="150" y1="126" x2="178" y2="138" stroke="#241c2e" stroke-width="3"/>`);
  }
  // default: lake
  return tag(`
    <defs>
      <linearGradient id="ls${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7c88b"/><stop offset="0.5" stop-color="#ec9a72"/><stop offset="1" stop-color="#6c5b8a"/></linearGradient>
      <linearGradient id="lw${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#607692"/><stop offset="1" stop-color="#36425e"/></linearGradient>
    </defs>
    <rect width="320" height="180" fill="url(#ls${u})"/>
    <circle cx="158" cy="66" r="26" fill="#ffe9bc" opacity="0.95"/>
    <path d="M0,128 L55,84 L105,118 L155,72 L215,116 L270,86 L320,122 L320,180 L0,180 Z" fill="#4a4568" opacity="0.92"/>
    <rect y="130" width="320" height="50" fill="url(#lw${u})"/>
    <rect x="148" y="130" width="20" height="50" fill="#ffe9bc" opacity="0.25"/>`);
}

/* ---------------------------------------------------------
   3) HELPERS
   --------------------------------------------------------- */
const SESSION_KEY = "tfc_authed";
const isAuthed = () => sessionStorage.getItem(SESSION_KEY) === "yes";
const escapeHtml = (s) => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const isReal = (v) => v.driveId && v.driveId.trim() !== "";
const FIRST_YEAR = Math.min(...VIDEOS.map(v => v.year));

/* ---------------------------------------------------------
   4) LOGIN PAGE
   --------------------------------------------------------- */
function initLogin() {
  if (isAuthed()) { window.location.href = "movies.html"; return; }
  const input = document.getElementById("password");
  const button = document.getElementById("login-btn");
  const error = document.getElementById("error");
  const card = document.querySelector(".login-card");

  function attempt() {
    if (input.value === PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, "yes");
      window.location.href = "movies.html";
    } else {
      error.textContent = "That's not the password — try again!";
      error.classList.add("show");
      card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
      input.select();
    }
  }
  button.addEventListener("click", attempt);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") attempt(); });
  input.focus();
}

/* ---------------------------------------------------------
   5) GALLERY PAGE
   --------------------------------------------------------- */
let currentOrder = "oldest"; // "oldest" = 2008 first, "newest" = latest first

function initGallery() {
  if (!isAuthed()) { window.location.href = "index.html"; return; }

  const banner = document.getElementById("preview-banner");
  const realCount = VIDEOS.filter(isReal).length;
  if (banner) banner.style.display = realCount === 0 ? "flex" : "none";

  // sort toggle
  document.querySelectorAll(".sort-btn").forEach(btn => {
    if (btn.dataset.order === currentOrder) btn.classList.add("active");
    btn.addEventListener("click", () => {
      currentOrder = btn.dataset.order;
      document.querySelectorAll(".sort-btn").forEach(b => b.classList.toggle("active", b.dataset.order === currentOrder));
      renderCards();
    });
  });

  renderCards();

  const logout = document.getElementById("logout");
  if (logout) logout.addEventListener("click", () => {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = "index.html";
  });

  const modal = document.getElementById("modal");
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
}

function renderCards() {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  const list = [...VIDEOS].sort((a, b) =>
    currentOrder === "oldest" ? a.year - b.year : b.year - a.year
  );

  list.forEach((v, i) => {
    const volume = v.year - FIRST_YEAR + 1;
    const real = isReal(v);
    const card = document.createElement("div");
    card.className = "card";
    card.style.animationDelay = (i * 0.05) + "s";

    let thumbInner;
    if (real) {
      const thumbUrl = "https://drive.google.com/thumbnail?id=" + v.driveId + "&sz=w640";
      thumbInner =
        '<img src="' + thumbUrl + '" alt="" onerror="this.style.display=\'none\'">' +
        '<div class="year-badge">' + v.year + '</div>' +
        '<div class="play-badge"></div>';
    } else {
      thumbInner =
        scene(v.scene, v.year) +
        '<div class="year-badge">' + v.year + '</div>' +
        '<div class="soon-tag">Coming soon</div>';
    }

    card.innerHTML =
      '<div class="thumb">' + thumbInner + '</div>' +
      '<div class="card-body">' +
        '<h3>' + (v.note ? escapeHtml(v.note) : "Our week at the lake") + '</h3>' +
        '<div class="meta">Christina Lake &middot; Volume ' + volume + '</div>' +
      '</div>';

    card.addEventListener("click", () => openModal(v));
    grid.appendChild(card);
  });
}

function openModal(video) {
  const modal = document.getElementById("modal");
  const frame = document.getElementById("modal-frame");
  const sceneBox = document.getElementById("modal-scene");

  if (isReal(video)) {
    sceneBox.style.display = "none";
    frame.style.display = "block";
    frame.src = "https://drive.google.com/file/d/" + video.driveId + "/preview";
  } else {
    frame.style.display = "none";
    frame.src = "";
    sceneBox.style.display = "block";
    sceneBox.innerHTML = scene(video.scene, "m" + video.year) +
      '<div class="scene-overlay">' +
        '<div class="big">\u26FA</div>' +
        '<div class="t">' + video.year + ' montage</div>' +
        '<div class="d">This year\u2019s week-at-the-lake video will live right here once it\u2019s uploaded. Just a preview for now!</div>' +
      '</div>';
  }

  document.getElementById("modal-title").textContent = "Christina Lake " + video.year;
  document.getElementById("modal-desc").textContent = video.note ? video.note : "The week-at-the-lake montage.";
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("modal");
  modal.classList.remove("open");
  document.getElementById("modal-frame").src = "";
  document.body.style.overflow = "";
}

/* ---------------------------------------------------------
   6) BOOT
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "login") initLogin();
  if (page === "gallery") initGallery();
});
