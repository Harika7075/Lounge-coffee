// ===== Lounge Coffee — animation effects =====

document.addEventListener("DOMContentLoaded", () => {
  // Scroll reveal
  const revealEls = document.querySelectorAll(".reveal, .reveal-group");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => observer.observe(el));

  // Floating coffee beans
  const field = document.createElement("div");
  field.className = "bean-field";
  const beanEmojis = ["☕", "🫘", "🌰"];
  for (let i = 0; i < 12; i++) {
    const bean = document.createElement("span");
    bean.className = "bean";
    bean.textContent = beanEmojis[i % beanEmojis.length];
    bean.style.left = Math.random() * 100 + "vw";
    bean.style.animationDuration = (12 + Math.random() * 10) + "s";
    bean.style.animationDelay = (Math.random() * 10) + "s";
    bean.style.fontSize = (1 + Math.random() * 1.2) + "rem";
    field.appendChild(bean);
  }
  document.body.appendChild(field);

  // Scroll progress bar
  const bar = document.createElement("div");
  bar.id = "scroll-progress";
  document.body.appendChild(bar);
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = scrolled + "%";
  });

  // Cursor bean trail (desktop only, throttled)
  let lastTrail = 0;
  if (!("ontouchstart" in window)) {
    document.addEventListener("mousemove", (e) => {
      const now = Date.now();
      if (now - lastTrail < 120) return;
      lastTrail = now;
      const bean = document.createElement("span");
      bean.className = "cursor-bean";
      bean.textContent = ["☕", "🫘"][Math.floor(Math.random() * 2)];
      bean.style.left = e.clientX + "px";
      bean.style.top = e.clientY + "px";
      document.body.appendChild(bean);
      setTimeout(() => bean.remove(), 900);
    });
  }

  // Parallax on hero cups
  const heroCups = document.querySelector(".hero-cups");
  if (heroCups) {
    window.addEventListener("scroll", () => {
      const offset = window.scrollY * 0.15;
      heroCups.style.transform = `translateY(${offset}px)`;
    });
  }

  // Animated stat counters
  const counters = document.querySelectorAll(".stat .num");
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(progress * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(tick);
  }
});
