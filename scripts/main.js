import { TRANSLATIONS } from "./translations.js";
import { PROJECTS_DATA, CONTACT_CONFIG } from "./data.js";
import { initCyberpunkCursor } from "./cursor.js";
import { initVisualEffects } from "./effects.js";

// Conditionally load Popover polyfill only when native support is missing
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {
    // Graceful fallback if offline
  });
}

const STORAGE_KEY = "deezzy-lang";

const state = {
  lang: loadInitialLanguage(),
  terminalCmd: "whoami",
  projectFilter: "all",
  syncNav: null
};

function loadInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "vi" || saved === "en") return saved;
  } catch {
    // Ignore storage restriction
  }
  return "vi";
}

function saveLanguage(lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage restriction
  }
}

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

/* ==========================================================================
   1. BILINGUAL ENGINE (VI / EN WITHOUT PAGE RELOAD)
   ========================================================================== */

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.vi;
  state.lang = lang;

  document.documentElement.lang = lang;
  document.title = dict.meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute("content", dict.meta.description);
  }

  // Update static data-i18n text nodes
  for (const el of document.querySelectorAll("[data-i18n]")) {
    const value = getNestedValue(dict, el.dataset.i18n);
    if (typeof value === "string") {
      el.textContent = value;
    }
  }

  // Update accessible labels
  for (const el of document.querySelectorAll("[data-i18n-aria]")) {
    const value = getNestedValue(dict, el.dataset.i18nAria);
    if (typeof value === "string") {
      el.setAttribute("aria-label", value);
    }
  }

  // Update language switcher buttons
  for (const btn of document.querySelectorAll(".lang-btn")) {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  }

  // Re-render all dynamic sections in the selected language while preserving interactive state
  renderTerminalView(state.terminalCmd);
  renderAboutFacts(dict);
  renderInterests(dict);
  renderProjects(state.projectFilter);
  renderSetup(dict);
  renderJourney(dict);
  renderContact(dict);
  if (typeof state.syncNav === "function") {
    state.syncNav(true);
  }
}

function initLanguageSwitcher() {
  const container = document.querySelector(".lang-toggle");
  if (!container) return;

  container.addEventListener("click", (event) => {
    const btn = event.target.closest(".lang-btn");
    if (!btn) return;
    const nextLang = btn.dataset.lang;
    if (nextLang && nextLang !== state.lang && TRANSLATIONS[nextLang]) {
      saveLanguage(nextLang);
      applyLanguage(nextLang);
    }
  });
}

/* ==========================================================================
   2. RESPONSIVE SITE NAVIGATION (SINGLE TREE + POPOVER + SCROLLSPY)
   ========================================================================== */

function initNavigation() {
  const header = document.getElementById("site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = document.getElementById("site-menu");
  if (!header || !inner || !menu) return;

  let lastMeasuredWidth = 0;

  const syncNavLayout = (force = false) => {
    const currentWidth = header.clientWidth;
    const isCurrentlyWide = header.classList.contains("is-wide");

    if (!force && !isCurrentlyWide && currentWidth <= lastMeasuredWidth && lastMeasuredWidth !== 0) {
      return;
    }
    lastMeasuredWidth = currentWidth;

    const wasOpen = !isCurrentlyWide && menu.matches(":popover-open");

    header.classList.add("is-measuring");
    header.classList.add("is-wide");
    menu.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth;

    if (!fitsInline) {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen && typeof menu.showPopover === "function") {
        try {
          menu.showPopover();
        } catch {
          // Ignore if popover cannot be reopened during resize
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  };

  state.syncNav = syncNavLayout;

  const ro = new ResizeObserver(() => syncNavLayout(false));
  ro.observe(header);
  ro.observe(menu);
  syncNavLayout(true);

  // Close mobile popover when clicking an anchor link
  menu.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link) return;
    if (!header.classList.contains("is-wide") && typeof menu.hidePopover === "function") {
      try {
        menu.hidePopover();
      } catch {
        // Already closed
      }
    }
  });

  // Scrollspy for active section indicator
  const navLinks = Array.from(menu.querySelectorAll("a[href^='#']"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = `#${entry.target.id}`;
          for (const link of navLinks) {
            if (link.getAttribute("href") === id) {
              link.setAttribute("aria-current", "page");
            } else {
              link.removeAttribute("aria-current");
            }
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    for (const section of sections) {
      observer.observe(section);
    }
  }
}

/* ==========================================================================
   3. HERO TERMINAL TABS
   ========================================================================== */

function renderTerminalView(cmdKey) {
  const panel = document.getElementById("term-panel");
  const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.vi;
  const view = dict.hero.terminalViews[cmdKey];
  if (!view || !panel) return;

  panel.replaceChildren();

  const cmdLine = document.createElement("div");
  cmdLine.className = "term-line";
  const promptSpan = document.createElement("span");
  promptSpan.className = "term-prompt";
  promptSpan.textContent = "$";
  cmdLine.append(promptSpan, document.createTextNode(view.command));
  panel.appendChild(cmdLine);

  if (view.type === "kv" && Array.isArray(view.rows)) {
    const dl = document.createElement("dl");
    dl.className = "term-kv";
    for (const row of view.rows) {
      const wrapper = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = row.key;
      const dd = document.createElement("dd");
      dd.textContent = row.value;
      wrapper.append(dt, dd);
      dl.appendChild(wrapper);
    }
    panel.appendChild(dl);
  } else if (view.type === "list" && Array.isArray(view.items)) {
    const ul = document.createElement("ul");
    ul.className = "term-list";
    for (const item of view.items) {
      const li = document.createElement("li");
      li.textContent = item;
      ul.appendChild(li);
    }
    panel.appendChild(ul);
  }

  if (view.note) {
    const note = document.createElement("p");
    note.className = "term-note";
    note.textContent = view.note;
    panel.appendChild(note);
  }
}

function initTerminalTabs() {
  const tablist = document.querySelector(".terminal-tabs");
  const panel = document.getElementById("term-panel");
  if (!tablist || !panel) return;

  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

  const activateTab = (tab) => {
    for (const t of tabs) {
      const isSelected = t === tab;
      t.setAttribute("aria-selected", String(isSelected));
      t.tabIndex = isSelected ? 0 : -1;
    }
    panel.setAttribute("aria-labelledby", tab.id);
    state.terminalCmd = tab.dataset.cmd || "whoami";
    renderTerminalView(state.terminalCmd);
  };

  tablist.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) activateTab(tab);
  });

  tablist.addEventListener("keydown", (event) => {
    const current = event.target.closest('[role="tab"]');
    if (!current) return;
    const index = tabs.indexOf(current);
    let nextIndex = -1;

    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== -1) {
      event.preventDefault();
      tabs[nextIndex].focus();
      activateTab(tabs[nextIndex]);
    }
  });
}

/* ==========================================================================
   4. DYNAMIC SECTION RENDERERS
   ========================================================================== */

function renderAboutFacts(dict) {
  const list = document.getElementById("about-facts");
  if (!list) return;

  list.replaceChildren();
  for (const fact of dict.about.facts) {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.className = "fact-label";
    label.textContent = fact.label;
    const value = document.createElement("span");
    value.className = "fact-value";
    value.textContent = fact.value;
    li.append(label, value);
    list.appendChild(li);
  }
}

function renderInterests(dict) {
  const grid = document.getElementById("interests-grid");
  if (!grid) return;

  grid.replaceChildren();
  for (const item of dict.interests.items) {
    const article = document.createElement("article");
    article.className = `interest-card depth-surface interest-${item.id}`;
    article.setAttribute("data-tilt", "");

    const top = document.createElement("div");
    top.className = "interest-top";
    const num = document.createElement("span");
    num.className = "interest-num";
    num.textContent = item.num;
    const badge = document.createElement("span");
    badge.className = "interest-tag";
    badge.textContent = item.badge;
    top.append(num, badge);

    const h3 = document.createElement("h3");
    h3.textContent = item.title;

    const desc = document.createElement("p");
    desc.textContent = item.desc;

    const ul = document.createElement("ul");
    ul.className = "tag-list";
    for (const tag of item.tags) {
      const li = document.createElement("li");
      li.textContent = tag;
      ul.appendChild(li);
    }

    article.append(top, h3, desc, ul);
    grid.appendChild(article);
  }
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.vi;
  const filtered =
    filter === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((item) => item.category === filter);

  grid.replaceChildren();

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "contact-empty";
    empty.textContent = dict.projects.emptyState;
    grid.appendChild(empty);
    return;
  }

  for (const project of filtered) {
    const copy = project[state.lang] || project.en;
    const article = document.createElement("article");
    article.className = "lab-card depth-surface";
    article.setAttribute("data-tilt", "");

    if (project.image) {
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = copy.name;
      img.loading = "lazy";
      article.appendChild(img);
    }

    const head = document.createElement("div");
    head.className = "lab-card-head";

    const cat = document.createElement("span");
    cat.className = "lab-cat";
    cat.textContent = dict.projects.categoryLabels[project.category] || project.category;

    const status = document.createElement("span");
    status.className = "lab-status";
    status.dataset.status = project.status;
    status.textContent = dict.projects.statusLabels[project.status] || project.status;

    head.append(cat, status);

    const title = document.createElement("h3");
    title.textContent = copy.name;

    const desc = document.createElement("p");
    desc.textContent = copy.description;

    const tools = document.createElement("div");
    tools.className = "lab-tools";
    for (const tool of project.tools) {
      const span = document.createElement("span");
      span.textContent = tool;
      tools.appendChild(span);
    }

    article.append(head, title, desc, tools);

    if (project.repoUrl) {
      const link = document.createElement("a");
      link.href = project.repoUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "lab-link";
      link.textContent = `${dict.projects.repoLink} →`;
      article.appendChild(link);
    }

    grid.appendChild(article);
  }
}

function initProjectFilters() {
  const controls = document.querySelector(".lab-controls");
  if (!controls) return;

  const buttons = Array.from(controls.querySelectorAll(".filter-btn"));

  controls.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;

    for (const b of buttons) {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    }

    state.projectFilter = btn.dataset.filter || "all";
    renderProjects(state.projectFilter);
  });
}

function renderSetup(dict) {
  const grid = document.getElementById("setup-grid");
  if (!grid) return;

  grid.replaceChildren();
  for (const panel of dict.setup.panels) {
    const article = document.createElement("article");
    article.className = "setup-panel depth-surface";
    article.setAttribute("data-tilt", "");

    const header = document.createElement("div");
    header.className = "setup-panel-header";

    const code = document.createElement("span");
    code.className = "setup-code";
    code.textContent = panel.code;

    const title = document.createElement("h3");
    title.textContent = panel.title;

    header.append(code, title);

    const dl = document.createElement("dl");
    dl.className = "spec-list";
    for (const spec of panel.specs) {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = spec.label;
      const dd = document.createElement("dd");
      dd.textContent = spec.value;
      row.append(dt, dd);
      dl.appendChild(row);
    }

    article.append(header, dl);
    grid.appendChild(article);
  }
}

function renderJourney(dict) {
  const list = document.getElementById("journey-list");
  if (!list) return;

  list.replaceChildren();
  for (const item of dict.journey.steps) {
    const li = document.createElement("li");
    li.className = "journey-item";

    const step = document.createElement("span");
    step.className = "journey-step";
    step.textContent = item.step;

    const tag = document.createElement("span");
    tag.className = "journey-tag";
    tag.textContent = item.tag;

    const content = document.createElement("div");
    content.className = "journey-content";
    const h3 = document.createElement("h3");
    h3.textContent = item.title;
    const p = document.createElement("p");
    p.textContent = item.desc;
    content.append(h3, p);

    li.append(step, tag, content);
    list.appendChild(li);
  }
}

function renderContact(dict) {
  const box = document.getElementById("contact-box");
  if (!box) return;

  const activeContacts = CONTACT_CONFIG.filter((item) => item.enabled);

  box.replaceChildren();

  if (activeContacts.length === 0) {
    const msg = document.createElement("p");
    msg.className = "contact-empty";
    msg.textContent = dict.contact.empty;
    box.appendChild(msg);
    return;
  }

  const list = document.createElement("div");
  list.className = "contact-links";

  for (const item of activeContacts) {
    const hasHref = typeof item.href === "string" && item.href.trim() !== "";
    const el = document.createElement(hasHref ? "a" : "div");
    el.className = "contact-item";

    if (hasHref) {
      el.href = item.href;
      if (item.external) {
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
    }

    const label = document.createElement("span");
    label.className = "contact-label";
    label.textContent = dict.contact.labels[item.labelKey] || item.labelKey;

    const val = document.createElement("span");
    val.className = "contact-value";
    val.textContent = item.displayKey ? dict.contact[item.displayKey] : item.display;

    el.append(label, val);
    list.appendChild(el);
  }

  box.appendChild(list);
}

/* ==========================================================================
   BOOT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initLanguageSwitcher();
  initTerminalTabs();
  initProjectFilters();
  applyLanguage(state.lang);
  initCyberpunkCursor();
  initVisualEffects();
});
