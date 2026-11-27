(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- sticky header ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    document.querySelectorAll(".mobile-nav a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- rolling gallery controls ---------- */
  const rails = Array.from(document.querySelectorAll("[data-rail]"));
  const railButton = document.querySelector("[data-rail-toggle]");
  let railsPaused = false;

  if (railButton) {
    railButton.addEventListener("click", () => {
      railsPaused = !railsPaused;
      rails.forEach((rail) => rail.classList.toggle("is-paused", railsPaused));
      railButton.setAttribute("aria-pressed", String(railsPaused));
      railButton.textContent = railsPaused ? "Play motion" : "Pause motion";
    });
  }

  // Respect the OS setting: start paused, and say so.
  if (reduceMotion && railButton) {
    railsPaused = true;
    rails.forEach((rail) => rail.classList.add("is-paused"));
    railButton.setAttribute("aria-pressed", "true");
    railButton.textContent = "Play motion";
  }

  /* ---------- reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll(
    ".pillars__head, .pillar, .section-head, .priority, .missions__intro, .mission-list li, .programme__head, .feature, .number, .news-card, .leadership__copy, .people li, .funding__inner > div"
  );

  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((el, index) => {
      el.classList.add("will-reveal");
      el.style.transitionDelay = `${Math.min(index % 6, 5) * 45}ms`;
      observer.observe(el);
    });
  }

  /* ---------- count-up figures ---------- */
  const counters = document.querySelectorAll("[data-count]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const animate = (el) => {
      const target = parseFloat(el.dataset.count);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const decimals = String(target).includes(".") ? 1 : 0;
      const duration = 1400;
      const start = performance.now();

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = (target * eased).toFixed(decimals);
        el.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      };
      requestAnimationFrame(step);
    };

    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            countObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((el) => countObserver.observe(el));
  }
})();
