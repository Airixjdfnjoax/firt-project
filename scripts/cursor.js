/**
 * Custom Cyberpunk Desktop Cursor System.
 * - Pointer-fine & reduced-motion aware
 * - Zero click/selection blocking (pointer-events: none)
 * - Fixed DOM pool (core, tracking ring, 5 trail nodes)
 * - Restrained magnetic button attraction + click pulse
 */

export function initCyberpunkCursor() {
  const finePointerQuery = window.matchMedia("(pointer: fine)");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!finePointerQuery.matches || reducedMotionQuery.matches) {
    return;
  }

  const layer = document.createElement("div");
  layer.className = "cp-cursor-layer";
  layer.setAttribute("aria-hidden", "true");

  const ring = document.createElement("div");
  ring.className = "cp-cursor-ring";

  const core = document.createElement("div");
  core.className = "cp-cursor-core";

  const TRAIL_COUNT = 5;
  const trails = Array.from({ length: TRAIL_COUNT }, () => {
    const dot = document.createElement("div");
    dot.className = "cp-cursor-trail";
    layer.appendChild(dot);
    return { el: dot, x: -100, y: -100 };
  });

  layer.append(ring, core);
  document.body.appendChild(layer);
  document.body.classList.add("has-custom-cursor");

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let rafId = null;
  let isVisible = false;
  let activeMagneticEl = null;

  const updateHoverState = (target) => {
    if (!(target instanceof Element)) {
      layer.removeAttribute("data-state");
      return;
    }

    const buttonEl = target.closest("button, .btn, [role='tab']");
    if (buttonEl) {
      layer.dataset.state = "button";
      return;
    }

    const linkEl = target.closest("a[href]");
    if (linkEl) {
      layer.dataset.state = "link";
      return;
    }

    const cardEl = target.closest(".interest-card, .lab-card, .setup-panel, .contact-item");
    if (cardEl) {
      layer.dataset.state = "card";
      return;
    }

    layer.removeAttribute("data-state");
  };

  const resetMagnetic = () => {
    if (activeMagneticEl) {
      activeMagneticEl.style.transform = "";
      activeMagneticEl = null;
    }
  };

  const renderFrame = () => {
    rafId = null;
    if (document.hidden || !isVisible) return;

    // Smoothly ease tracking ring toward pointer
    ringX += (mouseX - ringX) * 0.2;
    ringY += (mouseY - ringY) * 0.2;

    core.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

    let prevX = mouseX;
    let prevY = mouseY;
    for (let i = 0; i < trails.length; i += 1) {
      const t = trails[i];
      t.x += (prevX - t.x) * 0.34;
      t.y += (prevY - t.y) * 0.34;
      const alpha = Math.max(0, (1 - i / TRAIL_COUNT) * 0.45);
      t.el.style.opacity = String(alpha);
      t.el.style.transform = `translate3d(${t.x}px, ${t.y}px, 0) scale(${1 - i * 0.12})`;
      prevX = t.x;
      prevY = t.y;
    }

    if (Math.abs(mouseX - ringX) > 0.2 || Math.abs(mouseY - ringY) > 0.2) {
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  const scheduleFrame = () => {
    if (rafId === null && !document.hidden && isVisible) {
      rafId = requestAnimationFrame(renderFrame);
    }
  };

  const onMouseMove = (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (!isVisible) {
      isVisible = true;
      ringX = mouseX;
      ringY = mouseY;
      for (const t of trails) {
        t.x = mouseX;
        t.y = mouseY;
      }
      layer.classList.add("is-visible");
    }

    updateHoverState(event.target);

    // Restrained magnetic attraction for CTA buttons
    const magneticTarget =
      event.target instanceof Element ? event.target.closest("[data-magnetic]") : null;
    if (magneticTarget) {
      if (activeMagneticEl && activeMagneticEl !== magneticTarget) {
        resetMagnetic();
      }
      activeMagneticEl = magneticTarget;
      const rect = magneticTarget.getBoundingClientRect();
      const offsetX = Math.max(-6, Math.min(6, (event.clientX - (rect.left + rect.width / 2)) * 0.14));
      const offsetY = Math.max(-5, Math.min(5, (event.clientY - (rect.top + rect.height / 2)) * 0.14));
      magneticTarget.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
    } else {
      resetMagnetic();
    }

    scheduleFrame();
  };

  const onMouseDown = (event) => {
    if (!isVisible || document.hidden) return;
    const pulse = document.createElement("span");
    pulse.className = "cp-cursor-pulse";
    pulse.style.insetInlineStart = `${event.clientX}px`;
    pulse.style.insetBlockStart = `${event.clientY}px`;
    layer.appendChild(pulse);
    pulse.addEventListener("animationend", () => pulse.remove(), { once: true });
  };

  const onMouseLeave = () => {
    isVisible = false;
    layer.classList.remove("is-visible");
    resetMagnetic();
    for (const t of trails) {
      t.el.style.opacity = "0";
    }
  };

  const onVisibilityChange = () => {
    if (document.hidden && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  };

  const teardown = () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    document.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mousedown", onMouseDown);
    document.removeEventListener("mouseleave", onMouseLeave);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    resetMagnetic();
    document.body.classList.remove("has-custom-cursor");
    layer.remove();
  };

  document.addEventListener("mousemove", onMouseMove, { passive: true });
  document.addEventListener("mousedown", onMouseDown, { passive: true });
  document.addEventListener("mouseleave", onMouseLeave);
  document.addEventListener("visibilitychange", onVisibilityChange);

  const onMediaChange = () => {
    if (!finePointerQuery.matches || reducedMotionQuery.matches) {
      teardown();
    }
  };

  finePointerQuery.addEventListener("change", onMediaChange);
  reducedMotionQuery.addEventListener("change", onMediaChange);
}
