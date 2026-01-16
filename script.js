// =========================
// DOM Elements
// =========================
const yearEl = document.getElementById("year");
const pricingBtn = document.querySelectorAll(".btn.primary");
const scrollToPricingBtn = document.querySelectorAll(".scroll-to-pricing");
const scrollToTopBtn = document.querySelectorAll(".scroll-to-top");
const fakeSignupBtns = document.querySelectorAll(".fake-signup");
const toggleModeBtn = document.querySelectorAll(".toggle-mode");
const refreshStatsBtn = document.querySelectorAll(".refresh-stats");

const visitorsEl = document.getElementById("visitors");
const signupsEl = document.getElementById("signups");
const convEl = document.getElementById("conv");
const revEl = document.getElementById("rev");
const timeNowEl = document.getElementById("timeNow");
const lineEl = document.getElementById("line");

// =========================
// Initialization
// =========================
yearEl.textContent = new Date().getFullYear();

// =========================
// Scroll Helpers
// =========================
function scrollToElement(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// Scroll to Pricing
scrollToPricingBtn.forEach(btn => {
  btn.addEventListener("click", () => scrollToElement("pricing"));
});

// Scroll to Top
scrollToTopBtn.forEach(btn => {
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});

// =========================
// Fake Signup Flow
// =========================
function fakeSignupFlow() {
  fakeSignupBtns.forEach(btn => (btn.textContent = "Processing..."));

  setTimeout(() => {
    fakeSignupBtns.forEach(btn => (btn.textContent = "Start Free Trial"));
    alert("Signup flow not implemented. This is a demo landing page.");
  }, 800);
}

fakeSignupBtns.forEach(btn => btn.addEventListener("click", fakeSignupFlow));

// =========================
// Dark/Light Mode Toggle
// =========================
function toggleMode() {
  document.body.classList.toggle("light-mode");
}

toggleModeBtn.forEach(btn => btn.addEventListener("click", toggleMode));

// =========================
// Randomize Dashboard Stats
// =========================
function randomizeStats() {
  visitorsEl.textContent = (10000 + Math.floor(Math.random() * 9000)).toLocaleString();
  signupsEl.textContent = (800 + Math.floor(Math.random() * 900)).toLocaleString();
  convEl.textContent = (Math.random() * 8 + 4).toFixed(1) + "%";
  revEl.textContent = "$" + Math.floor(Math.random() * 15000).toLocaleString();
  timeNowEl.textContent = new Date().toLocaleTimeString();
}

refreshStatsBtn.forEach(btn => btn.addEventListener("click", randomizeStats));

// =========================
// Auto-update stats (cleaned)
// =========================
setInterval(() => {
  if (Math.random() > 0.55) randomizeStats();
}, 3500);

// =========================
// Line hue scroll effect
// =========================
window.addEventListener("scroll", () => {
  if (lineEl) {
    const y = window.scrollY || 0;
    lineEl.style.filter = `hue-rotate(${y % 360}deg)`;
  }
});
