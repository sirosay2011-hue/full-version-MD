/* =========================
   АНИМАЦИИ СТРАНИЦЫ CREATOR
========================= */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- полоса прокрутки сверху ---------- */

const progress = document.getElementById("progress");
let ticking = false;

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  progress.style.transform = "scaleX(" + ratio + ")";
  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(updateProgress);
  }
}, { passive: true });

updateProgress();


/* ---------- появление блоков при прокрутке ---------- */

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("in"));
}


/* ---------- цифры считаются от начального значения ---------- */

function countUp(el) {
  const target = Number(el.dataset.count);
  const from = Number(el.dataset.from || 0);
  const duration = 1400;
  const start = performance.now();

  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(from + (target - from) * eased);
    if (t < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

const counters = document.querySelectorAll("[data-count]");

if ("IntersectionObserver" in window && !reduceMotion) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(el => counterObserver.observe(el));
}


/* ---------- печатающийся заголовок ---------- */

const typed = document.querySelector("[data-type]");

if (typed && !reduceMotion) {
  const full = typed.dataset.type;
  typed.setAttribute("aria-label", full);
  typed.textContent = "";
  typed.classList.add("typing");

  let i = 0;
  const timer = setInterval(() => {
    i++;
    typed.textContent = full.slice(0, i);
    if (i >= full.length) {
      clearInterval(timer);
      setTimeout(() => typed.classList.remove("typing"), 1200);
    }
  }, 55);
}


/* ---------- подсветка текущего раздела в меню ---------- */

const spyLinks = document.querySelectorAll("nav a[data-spy]");

if ("IntersectionObserver" in window && spyLinks.length) {
  const spyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      spyLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.spy === entry.target.id);
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  spyLinks.forEach(link => {
    const section = document.getElementById(link.dataset.spy);
    if (section) spyObserver.observe(section);
  });
}