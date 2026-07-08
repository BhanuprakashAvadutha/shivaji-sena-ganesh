/* ═══════════════════════════════════════════════════
   SHIVAJI SENA YOUTH · GANESH UTSAV DUBBAK
   ═══════════════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger);

// always begin the darshan from the top
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);

/* ── Lenis ultra-smooth scrolling ── */
const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
window.lenis = lenis;
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

// anchor links via lenis
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    lenis.scrollTo(a.getAttribute("href"), { offset: -70 });
    document.getElementById("navbar").classList.remove("menu-open");
  });
});

/* ══════════ PRELOADER ══════════ */
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("preloader").classList.add("hidden"), 900);
});

/* ══════════ SOUND SYSTEM ══════════
   Drop a devotional track at assets/audio/aarti.mp3 and it will be used.
   Until then, a soft synthesized temple ambience (tanpura drone + bells)
   plays so the experience still has sound. */
let soundOn = false;
let howlerTrack = null;
let synth = null;

function tryHowler() {
  howlerTrack = new Howl({
    src: ["assets/audio/aarti.mp3"],
    loop: true,
    volume: 0.55,
    onloaderror: () => { howlerTrack = null; startSynthAmbience(); },
    onload: () => howlerTrack.play(),
  });
}

function startSynthAmbience() {
  if (synth) { synth.master.gain.setTargetAtTime(0.12, synth.ctx.currentTime, 0.5); return; }
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
  master.gain.setTargetAtTime(0.12, ctx.currentTime, 1.5);

  // tanpura-like drone: Sa & Pa with slow detune shimmer
  [110, 164.81, 220].forEach((f, i) => {
    const o = ctx.createOscillator();
    o.type = "triangle"; o.frequency.value = f;
    const g = ctx.createGain(); g.gain.value = 0.25 / (i + 1);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.1 + i * 0.07;
    const lfoG = ctx.createGain(); lfoG.gain.value = 1.2;
    lfo.connect(lfoG); lfoG.connect(o.detune);
    o.connect(g); g.connect(master); o.start(); lfo.start();
  });

  // gentle temple bell every ~9 seconds
  function bell() {
    if (!soundOn) return;
    const t = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((f, i) => {
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f * 2;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.08 / (i + 1), t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 4);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 4.2);
    });
    setTimeout(bell, 9000 + Math.random() * 5000);
  }
  setTimeout(bell, 2500);
  synth = { ctx, master };
}

function setSound(on) {
  soundOn = on;
  const btn = document.getElementById("sound-toggle");
  btn.classList.toggle("playing", on);
  if (on) {
    if (howlerTrack) howlerTrack.play();
    else if (synth) { synth.ctx.resume(); synth.master.gain.setTargetAtTime(0.12, synth.ctx.currentTime, 0.5); }
    else tryHowler();
  } else {
    if (howlerTrack) howlerTrack.pause();
    if (synth) synth.master.gain.setTargetAtTime(0, synth.ctx.currentTime, 0.3);
  }
}

document.getElementById("sound-toggle").addEventListener("click", () => setSound(!soundOn));

/* ══════════ ENTER OVERLAY ══════════ */
function enterSite(withSound) {
  lenis.scrollTo(0, { immediate: true });
  document.getElementById("enter-overlay").classList.add("hidden");
  if (withSound) setSound(true);
  heroIntro();
}
document.getElementById("enter-btn").addEventListener("click", () => enterSite(true));
document.getElementById("enter-silent").addEventListener("click", () => enterSite(false));

/* ══════════ NAVBAR ══════════ */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => navbar.classList.toggle("scrolled", window.scrollY > 60), { passive: true });
document.getElementById("nav-burger").addEventListener("click", () => navbar.classList.toggle("menu-open"));

/* ══════════ HERO INTRO ANIMATION ══════════ */
function heroIntro() {
  gsap.timeline()
    .from(".hero-eyebrow", { y: 30, opacity: 0, duration: 1, ease: "power3.out" })
    .from(".hero-title .line", { y: 90, opacity: 0, duration: 1.1, stagger: 0.15, ease: "power4.out" }, "-=0.6")
    .from(".hero-shloka", { y: 30, opacity: 0, duration: 0.9, ease: "power3.out" }, "-=0.5")
    .from(".hero-badges .badge", { y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power2.out" }, "-=0.4")
    .from(".hero-cta", { opacity: 0, duration: 0.8 }, "-=0.2")
    .from(".hero-diya", { opacity: 0, scale: 0, duration: 0.8, stagger: 0.2, ease: "back.out(2)" }, "-=0.8");
}

/* ══════════ SCROLL REVEALS ══════════ */
gsap.utils.toArray(".section-eyebrow, .section-title, .section-sub").forEach((el) => {
  gsap.from(el, {
    y: 50, opacity: 0, duration: 1, ease: "power3.out",
    scrollTrigger: { trigger: el, start: "top 88%" },
  });
});
[
  [".legacy-values .value-card", 0.12],
  [".events-grid .event-card", 0.1],
  [".team-grid .team-card", 0.08],
  [".count-grid .count-box", 0.1],
].forEach(([sel, stagger]) => {
  gsap.from(sel, {
    y: 60, opacity: 0, duration: 0.9, stagger, ease: "power3.out",
    scrollTrigger: { trigger: sel, start: "top 88%" },
  });
});
gsap.from(".legacy-quote, .legacy-text", {
  y: 40, opacity: 0, duration: 1, stagger: 0.2, ease: "power3.out",
  scrollTrigger: { trigger: "#legacy", start: "top 75%" },
});
gsap.from(".donate-card", {
  y: 70, opacity: 0, duration: 1, ease: "power3.out",
  scrollTrigger: { trigger: "#donate", start: "top 85%" },
});

/* timeline items + golden progress line */
gsap.utils.toArray(".tl-item").forEach((item) => {
  gsap.from(item, {
    y: 70, opacity: 0, duration: 0.9, ease: "power3.out",
    scrollTrigger: { trigger: item, start: "top 85%" },
  });
  ScrollTrigger.create({
    trigger: item, start: "top 65%", end: "bottom 35%",
    onToggle: (self) => item.classList.toggle("active", self.isActive),
  });
});
gsap.to(".timeline-progress", {
  height: "100%", ease: "none",
  scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: 0.5 },
});

/* ══════════ GALLERY SWIPER ══════════ */
new Swiper(".gallery-swiper", {
  slidesPerView: "auto",
  centeredSlides: true,
  spaceBetween: 24,
  loop: true,
  grabCursor: true,
  autoplay: { delay: 3200, disableOnInteraction: false },
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
});

/* ══════════ COUNTDOWN — next Ganesh Chaturthi ══════════ */
/* Update yearly. 2026: Sep 14 · 2027: Sep 3 (approx — adjust to panchangam) */
const chaturthiDates = ["2026-09-14T06:00:00+05:30", "2027-09-03T06:00:00+05:30"];
const target = chaturthiDates.map((d) => new Date(d)).find((d) => d > new Date()) || new Date(chaturthiDates.at(-1));
function tickCountdown() {
  let diff = Math.max(0, target - new Date());
  const d = Math.floor(diff / 864e5);
  const h = Math.floor(diff / 36e5) % 24;
  const m = Math.floor(diff / 6e4) % 60;
  const s = Math.floor(diff / 1e3) % 60;
  cdSet("cd-days", d); cdSet("cd-hours", h); cdSet("cd-mins", m); cdSet("cd-secs", s);
}
function cdSet(id, v) { document.getElementById(id).textContent = String(v).padStart(2, "0"); }
tickCountdown();
setInterval(tickCountdown, 1000);

/* ══════════ AMBIENT CANVAS — floating marigold petals & embers ══════════ */
const canvas = document.getElementById("ambient-canvas");
const cx = canvas.getContext("2d");
let W, H, petals = [];
const PETAL_COLORS = ["#ff9d2e", "#ffb84d", "#f5c04e", "#e8590c", "#ffd97a"];

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function spawnPetal() {
  return {
    x: Math.random() * W,
    y: -20 - Math.random() * H * 0.3,
    r: 2.5 + Math.random() * 5,
    vy: 0.3 + Math.random() * 0.7,
    vx: -0.3 + Math.random() * 0.6,
    rot: Math.random() * Math.PI * 2,
    vr: -0.02 + Math.random() * 0.04,
    color: PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
    alpha: 0.35 + Math.random() * 0.4,
    ember: Math.random() < 0.25,
  };
}
const COUNT = Math.min(46, Math.floor(window.innerWidth / 28));
for (let i = 0; i < COUNT; i++) { const p = spawnPetal(); p.y = Math.random() * H; petals.push(p); }

(function drawPetals() {
  cx.clearRect(0, 0, W, H);
  const t = performance.now() / 1000;
  for (const p of petals) {
    p.y += p.vy;
    p.x += p.vx + Math.sin(t + p.rot) * 0.25;
    p.rot += p.vr;
    if (p.y > H + 30) Object.assign(p, spawnPetal());
    cx.save();
    cx.globalAlpha = p.alpha;
    cx.translate(p.x, p.y);
    cx.rotate(p.rot);
    if (p.ember) {
      const g = cx.createRadialGradient(0, 0, 0, 0, 0, p.r * 2.2);
      g.addColorStop(0, p.color);
      g.addColorStop(1, "transparent");
      cx.fillStyle = g;
      cx.beginPath(); cx.arc(0, 0, p.r * 2.2, 0, Math.PI * 2); cx.fill();
    } else {
      cx.fillStyle = p.color;
      cx.beginPath();
      cx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
      cx.fill();
    }
    cx.restore();
  }
  requestAnimationFrame(drawPetals);
})();
