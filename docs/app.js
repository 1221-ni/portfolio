/* ============================================================
   app.js — 3D Cube Portfolio
   Custom scroll physics + cube rotation + interactions
   ============================================================ */

// ---- Image sources for 6 cube faces ----
const IMAGE_SRCS = [
  null,                          // face 0: TOP/nice    — 首页，无图
  null,                          // face 1: FRONT/to    — 技能，无图
  "images/exam-landing.png",     // face 2: RIGHT/meet  — 期末复习智能体
  "images/app-screenshot.jpg",   // face 3: BACK/you    — 健小将APP
  null,                          // face 4: LEFT/AI     — 经历，无图
  null,                          // face 5: BOTTOM      — 联系，无图
];

// Face names displayed in caption
const FACE_NAMES = [
  "nice",     // TOP
  "to",       // FRONT
  "meet",     // RIGHT
  "you",      // BACK
  "AI",       // LEFT
  ""          // BOTTOM
];

// ---- Constants ----
const N = FACE_NAMES.length;
const SWAP_RADIUS = 3;

// ---- DOM refs ----
const dom = {
  cube: document.getElementById("cube"),
  faces: [...document.querySelectorAll(".face")],
  scrollEl: document.getElementById("scroll_container"),
  strip: document.getElementById("scene_strip"),
  hudPct: document.getElementById("hud_pct"),
  progFill: document.getElementById("prog_fill"),
  sceneName: document.getElementById("scene_name"),
  captionNum: document.getElementById("face_caption_num"),
  captionName: document.getElementById("face_caption_name"),
  themeToggle: document.getElementById("theme_toggle"),
  cursorGlow: document.querySelector(".cursor-glow")
};

// ---- Build rotation stops for the cube ----
function buildStops(n) {
  const base = [
    { rx: 90, ry: 0 },
    { rx: 0, ry: 0 },
    { rx: 0, ry: -90 },
    { rx: 0, ry: -180 },
    { rx: 0, ry: -270 },
    { rx: -90, ry: -360 }
  ];
  const out = base.slice(0, Math.min(n, 6));
  for (let i = 6; i < n; i++) {
    out.push({ rx: 0, ry: -360 - (i - 6) * 90 });
  }
  return out;
}
const STOPS = buildStops(N);

function faceAtStop(i) {
  if (i < 6) return i;
  return 1 + ((i - 2) % 4);
}

function stopIndex(s) {
  return Math.min(N - 1, Math.floor(s * (N - 1)));
}

// ---- Ensure all sections exist ----
for (let i = dom.scrollEl.querySelectorAll("section").length; i < N; i++) {
  const sec = document.createElement("section");
  sec.id = `s${i}`;
  dom.scrollEl.appendChild(sec);
}

// ---- Build nav dots ----
dom.strip.innerHTML = "";
for (let i = 0; i < N; i++) {
  const a = document.createElement("a");
  a.href = `#s${i}`;
  a.className = "scene-dot" + (i === 0 ? " active" : "");
  dom.strip.appendChild(a);
}
const sceneDots = [...document.querySelectorAll(".scene-dot")];
const sections = [...document.querySelectorAll("#scroll_container section")];

// ---- Image management ----
const faceImgIdx = new Array(6).fill(-1);
let currentStop = -1;
const imagePromises = new Map();

function preloadImage(src) {
  if (!src) return Promise.resolve(null);
  if (imagePromises.has(src)) return imagePromises.get(src);
  const p = new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  imagePromises.set(src, p);
  return p;
}

// Preload all images
IMAGE_SRCS.forEach((src) => { if (src) preloadImage(src); });

async function setFaceImage(faceIdx, imgIdx, force = false) {
  if (!force && faceIdx === faceAtStop(currentStop)) return;
  if (!force && faceImgIdx[faceIdx] === imgIdx) return;
  faceImgIdx[faceIdx] = imgIdx;

  const src = IMAGE_SRCS[imgIdx];
  const face = dom.faces[faceIdx];
  if (!src) {
    // No image for this face — only remove direct img children, NOT inside .face-stack
    const existingImg = face.querySelector(":scope > img");
    if (existingImg) existingImg.remove();
    return;
  }

  await preloadImage(src);
  if (faceImgIdx[faceIdx] !== imgIdx) return; // stale

  let img = face.querySelector("img");
  if (!img) {
    img = new Image();
    face.appendChild(img);
  }
  img.alt = FACE_NAMES[imgIdx] ?? "";
  img.src = src;
}

// ---- Initial face images ----
for (let i = 0; i < N; i++) {
  if (IMAGE_SRCS[i]) setFaceImage(i, i, true);
}

// Preload adjacent faces as user scrolls
function checkImageSwaps(smooth) {
  const base = stopIndex(smooth);
  for (let offset = -SWAP_RADIUS; offset <= SWAP_RADIUS; offset++) {
    if (offset === 0) continue;
    const si = base + offset;
    if (si < 0 || si >= N) continue;
    setFaceImage(faceAtStop(si), si);
  }
}

// ---- HUD Update ----
let lastFaceIdx = -1;
function updateHUD(s) {
  const p = Math.round(s * 100);
  const si = stopIndex(s);
  currentStop = si;
  dom.hudPct.textContent = String(p).padStart(3, "0") + "%";
  dom.progFill.style.width = `${p}%`;
  if (si !== lastFaceIdx) {
    lastFaceIdx = si;
    const name = FACE_NAMES[si] ?? "";
    dom.sceneName.textContent = name;
    dom.captionNum.textContent = String(si + 1).padStart(2, "0");
    dom.captionName.textContent = name;
    sceneDots.forEach((d, i) => d.classList.toggle("active", i === si));
    // Trigger count-up animation when entering a new section
    if (!countedSections.has(si)) {
      countedSections.add(si);
      const section = sections[si];
      if (section) {
        section.querySelectorAll(".count-up").forEach((el) => {
          const end = parseFloat(el.dataset.end);
          const decimals = parseInt(el.dataset.decimals) || 0;
          countUp(el, end, decimals);
        });
      }
    }
  }
}

// ---- Cube Transform ----
const easeIO = (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

function setCubeTransform(s) {
  if (N < 2 || STOPS.length < 2) return;
  const t = s * (N - 1);
  const i = Math.min(Math.floor(t), N - 2);
  const f = easeIO(t - i);
  const a = STOPS[i];
  const b = STOPS[i + 1];
  const rx = a.rx + (b.rx - a.rx) * f;
  const ry = a.ry + (b.ry - a.ry) * f;
  dom.cube.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
}

// ---- Section tracking ----
let sectionTops = [];
function buildSectionTops() {
  sectionTops = sections.map(
    (s) => s.getBoundingClientRect().top + window.scrollY
  );
}

function sectionIndexFromScroll(y) {
  const mid = y + innerHeight * 0.5;
  let idx = 0;
  for (let i = 0; i < sectionTops.length; i++) {
    if (mid >= sectionTops[i]) idx = i;
  }
  return Math.min(idx, N - 1);
}

// ---- Theme ----
const mqPrefersDark = window.matchMedia("(prefers-color-scheme: dark)");
function getSystemTheme() {
  return mqPrefersDark.matches ? "dark" : "light";
}
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.style.colorScheme = theme;
}

// Force dark theme as default (respect HTML attribute)
(function initTheme() {
  const htmlTheme = document.documentElement.getAttribute("data-theme");
  if (htmlTheme) {
    applyTheme(htmlTheme);
  } else {
    applyTheme("dark");
  }
})();

dom.themeToggle.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || getSystemTheme();
  applyTheme(cur === "dark" ? "light" : "dark");
});

// ---- Cursor Glow ----
let glowTicking = false;
document.addEventListener("mousemove", (e) => {
  if (!dom.cursorGlow) return;
  if (glowTicking) return;
  glowTicking = true;
  requestAnimationFrame(() => {
    dom.cursorGlow.style.left = e.clientX + "px";
    dom.cursorGlow.style.top = e.clientY + "px";
    glowTicking = false;
  });
}, { passive: true });

// Hide glow on touch devices
window.addEventListener("touchstart", () => {
  if (dom.cursorGlow) dom.cursorGlow.style.display = "none";
}, { once: true });

// ---- Scroll Physics ----
const mqSmall = window.matchMedia("(max-width: 56.25em)");
let maxScroll = 1;
let lastScrollHeight = 0;
let lastInnerHeight = 0;

function resize() {
  const h = document.documentElement.scrollHeight;
  const vh = innerHeight;
  if (h === lastScrollHeight && vh === lastInnerHeight) return;
  lastScrollHeight = h;
  lastInnerHeight = vh;
  maxScroll = Math.max(1, h - vh);
  buildSectionTops();
}
resize();

let tgt = 0;
let smooth = 0;
let velocity = 0;
const ease = 0.1;
const dynamicFriction = (v) => (Math.abs(v) > 200 ? 0.8 : 0.9);

window.addEventListener("resize", () => {
  resize();
  tgt = maxScroll > 0 ? scrollY / maxScroll : 0;
  smooth = tgt;
});

// ResizeObserver for dynamic content changes
let resizePending = false;
const ro = new ResizeObserver(() => {
  if (resizePending) return;
  resizePending = true;
  requestAnimationFrame(() => {
    resize();
    tgt = maxScroll > 0 ? scrollY / maxScroll : 0;
    smooth = tgt;
    resizePending = false;
  });
});
ro.observe(document.documentElement);

// Native scroll → update tgt
window.addEventListener("scroll", () => {
  tgt = maxScroll > 0 ? scrollY / maxScroll : 0;
  tgt = Math.max(0, Math.min(1, tgt));
}, { passive: true });

// Custom wheel handler (inertia + friction)
window.addEventListener("wheel", (e) => {
  e.preventDefault();
  const linePx = 16;
  const pagePx = innerHeight * 0.9;
  const delta =
    e.deltaMode === 1 ? e.deltaY * linePx :
    e.deltaMode === 2 ? e.deltaY * pagePx :
    e.deltaY;
  if (Math.abs(delta) < 5) return;
  stopAnchorAnim();
  velocity += delta;
  velocity = Math.max(-600, Math.min(600, velocity));
}, { passive: false });

// ---- Reveal animations (IntersectionObserver) ----
const revealEls = [
  ...document.querySelectorAll(
    ".tag, h1, h2, .body-text, .stat-row, .cta, .cta-back, .h-line, .tech-tags, .skill-checklist, .contact-info, .contact-mini"
  )
];
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach((el) => io.observe(el));

// ---- Count-Up animation ----
function countUp(el, end, decimals = 0) {
  const duration = 2000;
  const startTime = performance.now();
  function tick(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
    const val = end * eased;
    el.textContent = decimals > 0 ? val.toFixed(decimals) : Math.floor(val).toString();
    if (progress < 1) requestAnimationFrame(tick);
    else el.textContent = decimals > 0 ? end.toFixed(decimals) : end.toString();
  }
  requestAnimationFrame(tick);
}

// Track which sections have had their count-up triggered
const countedSections = new Set();

// ---- Anchor smooth scroll ----
let anchorAnim = null;
let isAnchorScrolling = false;

function stopAnchorAnim() {
  if (anchorAnim) { cancelAnimationFrame(anchorAnim); anchorAnim = null; }
  isAnchorScrolling = false;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothScrollToY(targetY, duration = 900) {
  stopAnchorAnim();
  velocity = 0;
  isAnchorScrolling = true;
  const startY = window.scrollY;
  const diff = targetY - startY;
  const start = performance.now();
  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const y = startY + diff * easeInOutCubic(p);
    window.scrollTo(0, y);
    tgt = y / maxScroll;
    smooth = tgt;
    if (p < 1) {
      anchorAnim = requestAnimationFrame(tick);
    } else {
      anchorAnim = null;
      isAnchorScrolling = false;
    }
  }
  anchorAnim = requestAnimationFrame(tick);
}

// Interrupt anchor scroll on user input
window.addEventListener("touchstart", stopAnchorAnim, { passive: true });
window.addEventListener("mousedown", stopAnchorAnim, { passive: true });
window.addEventListener("keydown", stopAnchorAnim);

// Click on nav dots or anchor links
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#s"]');
  if (!a) return;
  const target = document.querySelector(a.getAttribute("href"));
  if (!target) return;
  e.preventDefault();
  const isHero = a.getAttribute("href") === "#s0";
  const idx = sections.indexOf(target);
  const baseY =
    idx >= 0
      ? sectionTops[idx]
      : target.getBoundingClientRect().top + window.scrollY;
  const extraOffset =
    mqSmall.matches && !isHero
      ? Math.max(0, target.offsetHeight - innerHeight)
      : 0;
  smoothScrollToY(Math.max(0, baseY + extraOffset));
});

// ---- Main animation loop ----
let lastNow = performance.now();

function frame(now) {
  requestAnimationFrame(frame);

  if (document.hidden) { lastNow = now; return; }

  const dt = Math.min((now - lastNow) / 1000, 0.05);
  lastNow = now;

  // Apply inertia
  velocity *= Math.pow(dynamicFriction(velocity), dt * 60);
  if (Math.abs(velocity) < 0.01) velocity = 0;

  if (Math.abs(velocity) > 0.2) {
    const next = Math.max(0, Math.min(scrollY + velocity * ease, maxScroll));
    window.scrollTo(0, next);
    tgt = next / maxScroll;
  }

  // Smooth interpolation toward target
  smooth += (tgt - smooth) * (1 - Math.exp(-dt * 8));
  smooth = Math.max(0, Math.min(1, smooth));

  updateHUD(smooth);
  checkImageSwaps(smooth);
  setCubeTransform(smooth);
}

requestAnimationFrame(frame);

// ---- Keyboard navigation ----
window.addEventListener("keydown", (e) => {
  const cur = stopIndex(smooth);
  if (e.key === "ArrowDown" || e.key === "j") {
    e.preventDefault();
    const next = Math.min(cur + 1, N - 1);
    smoothScrollToY(sectionTops[next]);
  } else if (e.key === "ArrowUp" || e.key === "k") {
    e.preventDefault();
    const prev = Math.max(cur - 1, 0);
    smoothScrollToY(sectionTops[prev]);
  } else if (e.key === "t") {
    // Quick theme toggle
    e.preventDefault();
    dom.themeToggle.click();
  }
});

// ---- Lightbox: manual hit detection (bypasses CSS 3D hit-testing bug) ----
(function initLightbox() {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<button class="lightbox-close">&times;</button><img src="" alt="">';
  document.body.appendChild(lb);

  const lbImg = lb.querySelector('img');

  function open(src) {
    lbImg.src = src;
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    lb.classList.remove('active');
    document.body.style.overflow = '';
  }

  lb.addEventListener('click', (e) => { if (e.target !== lbImg) close(); });
  lb.querySelector('.lightbox-close').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

  // Lightbox opens via data-lightbox-src attribute on any element
  // (Used by "查看大图" buttons in text cards — bypasses CSS 3D hit-testing bug)
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-lightbox-src]');
    if (!trigger) return;
    e.preventDefault();
    e.stopPropagation();
    open(trigger.getAttribute('data-lightbox-src'));
  });
})();

console.log("%c🧊 Claire's 3D Portfolio Ready %c| %cScroll to explore %c→",
  "font-size:1.2em;", "", "color:var(--accent);", "");
console.log("%c💡 Tips: Arrow keys to navigate | Press 'T' to toggle theme | Click polaroids to enlarge",
  "color:var(--muted); font-size:0.85em;");
