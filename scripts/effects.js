/**
 * Smooth 2.5D Motion & Depth Effects:
 * - Pointer-driven 2.5D card tilt + specular amber sheen (event-delegated)
 * - Minimalist 2.5D depth particle canvas in Hero
 * - Staggered 2.5D section reveals
 * - Subtle HUD scroll parallax
 * All effects pause when hidden and respect prefers-reduced-motion.
 */

export function initVisualEffects() {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointerQuery = window.matchMedia("(pointer: fine)");
  const prefersReduced = reducedMotionQuery.matches;

  initSectionReveals(prefersReduced);

  if (!prefersReduced) {
    initHeroParticles(reducedMotionQuery);
    initHudParallax(reducedMotionQuery);
    if (finePointerQuery.matches) {
      initTilt25D(reducedMotionQuery, finePointerQuery);
    }
  }
}

function initTilt25D(reducedMotionQuery, finePointerQuery) {
  let activeCard = null;
  let targetRx = 0;
  let targetRy = 0;
  let currentRx = 0;
  let currentRy = 0;
  let rafId = null;

  const MAX_TILT = 6;

  const tick = () => {
    rafId = null;
    if (!activeCard || document.hidden || reducedMotionQuery.matches || !finePointerQuery.matches) {
      return;
    }

    currentRx += (targetRx - currentRx) * 0.16;
    currentRy += (targetRy - currentRy) * 0.16;

    activeCard.style.transform =
      `rotateX(${currentRx.toFixed(2)}deg) rotateY(${currentRy.toFixed(2)}deg) translate3d(0, -3px, 8px)`;

    if (Math.abs(targetRx - currentRx) > 0.05 || Math.abs(targetRy - currentRy) > 0.05) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const resetActiveCard = () => {
    if (!activeCard) return;
    activeCard.classList.remove("is-tilting");
    activeCard.style.transform = "";
    activeCard = null;
    targetRx = 0;
    targetRy = 0;
    currentRx = 0;
    currentRy = 0;
  };

  document.addEventListener(
    "pointermove",
    (event) => {
      if (reducedMotionQuery.matches || !finePointerQuery.matches || event.pointerType !== "mouse") {
        return;
      }

      const card = event.target instanceof Element ? event.target.closest("[data-tilt]") : null;
      if (!card) {
        resetActiveCard();
        return;
      }

      if (activeCard && activeCard !== card) {
        resetActiveCard();
      }

      activeCard = card;
      activeCard.classList.add("is-tilting");

      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;

      card.style.setProperty("--mx", `${(relX * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(relY * 100).toFixed(1)}%`);

      targetRx = (0.5 - relY) * 2 * MAX_TILT;
      targetRy = (relX - 0.5) * 2 * MAX_TILT;

      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    },
    { passive: true }
  );

  document.addEventListener("pointerleave", resetActiveCard);
  window.addEventListener("blur", resetActiveCard);
}

function initSectionReveals(prefersReduced) {
  const sections = Array.from(document.querySelectorAll(".reveal"));
  if (sections.length === 0) return;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    for (const section of sections) {
      section.classList.add("is-visible");
    }
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("is-pending");
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      section.classList.add("is-visible");
    } else {
      section.classList.add("is-pending");
      observer.observe(section);
    }
  }
}

function initHeroParticles(reducedMotionQuery) {
  const canvas = document.getElementById("hero-canvas");
  const hero = document.getElementById("top");
  if (!(canvas instanceof HTMLCanvasElement) || !hero) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let heroInView = true;

  const PARTICLE_COUNT = 24;
  const particles = Array.from({ length: PARTICLE_COUNT }, (_, idx) => {
    const depth = 0.5 + (idx % 4) * 0.25;
    return {
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00032 * depth,
      vy: (Math.random() - 0.5) * 0.00032 * depth,
      size: 1.2 + depth * 0.9,
      color: idx % 5 === 0 ? "rgba(245, 158, 11, 0.5)" : "rgba(244, 244, 245, 0.26)"
    };
  });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = hero.clientWidth;
    height = hero.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const draw = () => {
    rafId = null;
    if (document.hidden || !heroInView || reducedMotionQuery.matches) return;

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > 1) p.vx *= -1;
      if (p.y < 0 || p.y > 1) p.vy *= -1;

      const px = p.x * width;
      const py = p.y * height;

      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(px, py, p.size, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = (p.x - q.x) * width;
        const dy = (p.y - q.y) * height;
        const distSq = dx * dx + dy * dy;
        if (distSq < 16000) {
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.055 * (1 - distSq / 16000)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(q.x * width, q.y * height);
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(draw);
  };

  const start = () => {
    if (rafId === null && !document.hidden && heroInView && !reducedMotionQuery.matches) {
      rafId = requestAnimationFrame(draw);
    }
  };

  const stop = () => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  resize();
  start();

  const ro = new ResizeObserver(resize);
  ro.observe(hero);

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        heroInView = entries[0]?.isIntersecting ?? true;
        if (heroInView) start();
        else stop();
      },
      { threshold: 0.01 }
    );
    io.observe(hero);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  reducedMotionQuery.addEventListener("change", () => {
    if (reducedMotionQuery.matches) {
      stop();
      ctx.clearRect(0, 0, width, height);
    }
  });
}

function initHudParallax(reducedMotionQuery) {
  const targets = Array.from(document.querySelectorAll("[data-parallax]"));
  if (targets.length === 0) return;

  let ticking = false;

  const update = () => {
    ticking = false;
    if (reducedMotionQuery.matches || window.innerWidth < 960) {
      for (const el of targets) el.style.transform = "";
      return;
    }

    const scrollY = Math.min(window.scrollY, 500);
    for (const el of targets) {
      const rate = Number(el.dataset.parallax) || 0;
      el.style.transform = `translate3d(0, ${(scrollY * rate).toFixed(1)}px, 0)`;
    }
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}
