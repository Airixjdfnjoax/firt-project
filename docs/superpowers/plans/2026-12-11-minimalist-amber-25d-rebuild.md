# DEEZZY Minimalist Monochrome-Amber 2.5D Rebuild Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the DEEZZY Personal Digital Archive into a modern minimalist dark website using a monochrome black-gray-white palette with amber/orange-yellow highlights and smooth GPU-composited 2.5D motion effects, preserving full VI/EN bilingual support and accessibility.

**Architecture:** Keep the zero-dependency vanilla HTML5/CSS3/ES-module architecture (`index.html`, `styles/main.css`, `scripts/main.js`, `scripts/translations.js`, `scripts/data.js`, `scripts/cursor.js`, `scripts/effects.js`). Replace cyberpunk neon/scanline/glitch styling with crisp monochrome obsidian/zinc surfaces, `#F59E0B`/`#FBBF24` amber highlights, and a unified 2.5D perspective & pointer-tilt engine (`transform-style: preserve-3d`, `rotateX`/`rotateY`/`translateZ`, scroll-linked depth reveal).

**Tech Stack:** Semantic HTML5, CSS Custom Properties + 3D Transforms, Vanilla ES Modules, `requestAnimationFrame`, `IntersectionObserver`, `ResizeObserver`.

## Global Constraints

- Dark background with monochrome black, gray, and white base (`#08080A`, `#101013`, `#18181D`, `#F5F5F7`, `#A1A1AA`) and amber/orange-yellow highlights (`#F59E0B`, `#FBBF24`, `#FB923C`).
- Preserve all personal identity facts for Đỗ Minh Đức (`deezzy`), Cam Đường, Lào Cai, Vietnam; keep phone/Zalo disabled in `CONTACT_CONFIG`.
- Preserve full VI/EN bilingual switching (`localStorage` key `deezzy-lang`, `vi` default) without page reload.
- Smooth 2.5D motion using compositor-only `transform`/`opacity`, disabled cleanly under `prefers-reduced-motion: reduce` and `pointer: coarse` for tilt/cursor.
- Zero horizontal overflow across `375px`, `768px`, and `1440px`, full keyboard navigation, visible `:focus-visible` states, and contrast >= 4.5:1.

## Review Focus

- 2.5D tilt cards must not clip focus outlines or cause horizontal scrollbars when rotated in 3D perspective.
- Custom desktop cursor (`pointer: fine`) must stay `pointer-events: none` and never block clicks or text selection.
- Language toggle (`VI`/`EN`) must update all visible text, `<html lang>`, `<title>`, and dynamic 2.5D cards without resetting active filters or scroll position.
- Reduced-motion mode must flatten 3D rotations/continuous animations while keeping all content visible (`opacity: 1`).
- Mobile (`375px`) popover menu and language toggle must remain usable with zero overlap.

---

### Task 1: Design Tokens, Monochrome-Amber Palette & 2.5D CSS System

**Files:**
- Modify: `styles/main.css`
- Modify: `assets/icons/favicon.svg`
- Modify: `index.html` (theme-color, clean minimalist atmosphere markup, `data-tilt` hooks)

- [ ] **Step 1: Update `assets/icons/favicon.svg` to monochrome + amber identity**
- [ ] **Step 2: Refactor `styles/main.css` tokens to monochrome black/gray/white + amber highlights (`#F59E0B`, `#FBBF24`) and remove cyberpunk scanlines/glitch/cyan-magenta tokens**
- [ ] **Step 3: Add 2.5D perspective containers, `preserve-3d` card depth layers (`translateZ`), specular sheen (`::after` radial gradient driven by `--mx`/`--my`), and smooth stagger reveal transitions**
- [ ] **Step 4: Update `index.html` `<meta name="theme-color">`, remove `.bg-scanlines`/`.bg-noise`/`.glitch-text`, and add `data-tilt` attributes on 2.5D interactive surfaces**

### Task 2: 2.5D Motion Engine, Pointer Tilt & Ambient Depth Canvas

**Files:**
- Modify: `scripts/effects.js`
- Modify: `scripts/cursor.js`

- [ ] **Step 1: Implement smooth `requestAnimationFrame` 2.5D pointer-tilt controller in `scripts/effects.js` for `[data-tilt]` elements (terminal HUD, interest cards, lab cards, setup panels) with `--mx`/`--my` specular highlight tracking**
- [ ] **Step 2: Update Hero `<canvas>` in `scripts/effects.js` to render subtle minimalist monochrome + warm-amber depth nodes with 2.5D parallax**
- [ ] **Step 3: Add staggered 2.5D scroll-reveal observer (`translate3d` + `rotateX` entry easing into flat resting state) respecting `prefers-reduced-motion`**
- [ ] **Step 4: Update `scripts/cursor.js` ring/core/trail colors to crisp white + amber (`#F59E0B`) matching the monochrome-amber theme**

### Task 3: Bilingual Copy Alignment & Dynamic Card Hooks

**Files:**
- Modify: `scripts/translations.js`
- Modify: `scripts/main.js`

- [ ] **Step 1: Update `scripts/translations.js` metadata/labels so theme references reflect the minimalist digital archive (no stale cyberpunk copy)**
- [ ] **Step 2: Ensure dynamically rendered `.interest-card`, `.lab-card`, `.setup-panel`, and `.contact-item` elements in `scripts/main.js` carry `data-tilt` and 2.5D inner depth wrappers cleanly**
- [ ] **Step 3: Re-bind or delegate 2.5D tilt listeners after filter/language re-renders so filtered cards always tilt smoothly**

### Task 4: Browser QA & Graphify Update

**Files:**
- Verify: `http://127.0.0.1:8125`
- Update: `graphify-out/`

- [ ] **Step 1: Serve locally and verify `1440px`, `768px`, `375px` in browser (console errors, 2.5D tilt/cursor, VI/EN toggle, project filters, mobile menu, overflow)**
- [ ] **Step 2: Run `graphify` update so `graphify-out/graph.json`, `GRAPH_REPORT.md`, and `graph.html` reflect the rebuilt codebase**
