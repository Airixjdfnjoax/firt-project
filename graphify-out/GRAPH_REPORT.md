# Graph Report - AGENT WORK  (2026-12-11)

## Corpus Check
- Corpus is ~11,286 words - fits in a single context window. You may not need a graph.

## Summary
- 31 nodes · 51 edges · 7 communities (2 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6

## God Nodes (most connected - your core abstractions)
1. `applyLanguage()` - 10 edges
2. `initVisualEffects()` - 6 edges
3. `initLanguageSwitcher()` - 3 edges
4. `renderTerminalView()` - 3 edges
5. `renderProjects()` - 3 edges
6. `initCyberpunkCursor()` - 2 edges
7. `PROJECTS_DATA` - 2 edges
8. `CONTACT_CONFIG` - 2 edges
9. `initTilt25D()` - 2 edges
10. `initSectionReveals()` - 2 edges

## Surprising Connections (you probably didn't know these)
- `applyLanguage()` --calls--> `renderProjects()`  [EXTRACTED]
  scripts/main.js → scripts/main.js  _Bridges community 0 → community 5_
- `initLanguageSwitcher()` --calls--> `applyLanguage()`  [EXTRACTED]
  scripts/main.js → scripts/main.js  _Bridges community 0 → community 4_

## Import Cycles
- None detected.

## Communities (7 total, 5 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.22
Nodes (9): applyLanguage(), getNestedValue(), initTerminalTabs(), renderAboutFacts(), renderContact(), renderInterests(), renderJourney(), renderSetup() (+1 more)

### Community 2 - "Community 2"
Cohesion: 0.60
Nodes (5): initHeroParticles(), initHudParallax(), initSectionReveals(), initTilt25D(), initVisualEffects()

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `initVisualEffects()` connect `Community 2` to `Community 1`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Why does `applyLanguage()` connect `Community 0` to `Community 1`, `Community 4`, `Community 5`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Why does `initLanguageSwitcher()` connect `Community 4` to `Community 0`, `Community 1`?**
  _High betweenness centrality (0.001) - this node is a cross-community bridge._