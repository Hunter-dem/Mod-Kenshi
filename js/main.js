(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  const label = (key, fallback) => window.SiteI18n?.t(key) || fallback;

  /* Sticky header state */
  const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 18);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Mobile navigation */
  const closeMenu = () => {
    nav.classList.remove("is-open");
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", label("nav.open", "Open menu"));
  };
  const openMenu = () => {
    nav.classList.add("is-open");
    header.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", label("nav.close", "Close menu"));
  };
  if (navToggle && nav) {
    navToggle.setAttribute("aria-label", label("nav.open", "Open menu"));
    document.addEventListener("language:changed", () => {
      navToggle.setAttribute("aria-label", label(nav.classList.contains("is-open") ? "nav.close" : "nav.open", "Open menu"));
    });
    navToggle.addEventListener("click", () => {
      nav.classList.contains("is-open") ? closeMenu() : openMenu();
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeMenu();
        navToggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (nav.classList.contains("is-open") && !nav.contains(event.target) && !navToggle.contains(event.target)) closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 920) closeMenu();
    });
  }

  /* Reveal on scroll. Content stays visible without JS or with reduced motion. */
  const revealItems = document.querySelectorAll("[data-reveal]");
  if (reducedMotion.matches || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* Fine pointer only: subtle tilt on the framed preview. */
  const previewShell = document.querySelector("[data-tilt]");
  const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (previewShell && canTilt && !reducedMotion.matches) {
    previewShell.addEventListener("pointermove", (event) => {
      const rect = previewShell.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      previewShell.style.setProperty("--ry", `${(px * 1.25).toFixed(3)}deg`);
      previewShell.style.setProperty("--rx", `${(-py * 1.05).toFixed(3)}deg`);
    });
    previewShell.addEventListener("pointerleave", () => {
      previewShell.style.setProperty("--rx", "0deg");
      previewShell.style.setProperty("--ry", "0deg");
    });
  }

  /* Full-size preview dialog */
  const dialog = document.getElementById("preview-dialog");
  const previewOpen = document.getElementById("preview-open");
  const previewClose = document.getElementById("preview-close");
  if (dialog && previewOpen && previewClose) {
    if (typeof dialog.showModal === "function") {
      previewOpen.addEventListener("click", () => {
        dialog.showModal();
        document.body.style.overflow = "hidden";
      });
      previewClose.addEventListener("click", () => dialog.close());
      dialog.addEventListener("close", () => {
        document.body.style.overflow = "";
        previewOpen.focus({ preventScroll: true });
      });
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      });
    } else {
      previewOpen.addEventListener("click", () => window.open("assets/img/preview-1600x900.jpg", "_blank", "noopener"));
    }
  }

  /* Embers drifting through the hero — lightweight canvas, disabled for reduced motion. */
  const canvas = document.getElementById("embers");
  if (canvas && !reducedMotion.matches) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let width = 0;
      let height = 0;
      let particles = [];
      let raf = 0;
      let last = 0;
      let inView = true;
      const palette = [[255, 144, 95], [255, 180, 120], [231, 89, 70], [255, 211, 158]];
      const random = (min, max) => min + Math.random() * (max - min);

      const makeParticle = (seeded) => ({
        x: Math.random() * width,
        y: seeded ? Math.random() * height : height + random(4, 40),
        r: random(0.55, 2.15),
        vy: random(0.12, 0.5),
        vx: random(-0.15, 0.15),
        drift: random(0, Math.PI * 2),
        speed: random(0.004, 0.014),
        phase: random(0, Math.PI * 2),
        alpha: random(0.14, 0.58),
        color: palette[Math.floor(Math.random() * palette.length)]
      });

      const resizeEmbers = () => {
        const rect = canvas.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.round(Math.min(50, Math.max(18, width / 29)));
        particles = Array.from({ length: count }, (_, index) => makeParticle(index % 3 !== 0));
      };

      const frame = (now) => {
        if (!inView || document.hidden) {
          raf = 0;
          return;
        }
        const step = last ? Math.min(34, now - last) / 16.667 : 1;
        last = now;
        ctx.clearRect(0, 0, width, height);
        ctx.globalCompositeOperation = "lighter";
        for (const p of particles) {
          p.drift += p.speed * step;
          p.y -= p.vy * step;
          p.x += (p.vx + Math.sin(p.drift) * 0.22) * step;
          if (p.y < -12) Object.assign(p, makeParticle(false));
          if (p.x < -12) p.x = width + 10;
          if (p.x > width + 12) p.x = -10;
          const flicker = 0.58 + Math.sin(p.phase + now * 0.0012) * 0.32;
          const alpha = p.alpha * flicker;
          ctx.beginPath();
          ctx.fillStyle = `rgba(${p.color[0]},${p.color[1]},${p.color[2]},${alpha.toFixed(3)})`;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";
        raf = requestAnimationFrame(frame);
      };

      const startEmbers = () => {
        if (!raf && inView && !document.hidden) {
          last = 0;
          raf = requestAnimationFrame(frame);
        }
      };

      resizeEmbers();
      startEmbers();

      let resizeTimer = 0;
      window.addEventListener("resize", () => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          resizeEmbers();
          if (!inView) return;
        }, 160);
      });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          if (raf) cancelAnimationFrame(raf);
          raf = 0;
        } else {
          startEmbers();
        }
      });
      if ("IntersectionObserver" in window) {
        const heroObserver = new IntersectionObserver((entries) => {
          inView = entries[0]?.isIntersecting ?? true;
          if (!inView && raf) {
            cancelAnimationFrame(raf);
            raf = 0;
          } else if (inView) {
            startEmbers();
          }
        }, { threshold: 0.01 });
        heroObserver.observe(canvas);
      }
      reducedMotion.addEventListener?.("change", (event) => {
        if (event.matches && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
          ctx.clearRect(0, 0, width, height);
        } else if (!event.matches) {
          startEmbers();
        }
      });
    }
  }
})();
