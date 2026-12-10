# DEEZZY — Cyberpunk Personal Digital Archive

Personal digital archive website for **Đỗ Minh Đức (Deezzy)** in Cam Đường, Lào Cai, Vietnam.
Built with semantic HTML5, modern CSS design tokens, and modular vanilla JavaScript.

## Project Structure

```text
/
  index.html
  styles/
    main.css            # Design tokens, spacing/type system, cyberpunk layout & cursor CSS
  scripts/
    translations.js     # Centralized VI (default) / EN dictionary
    data.js             # Central PROJECTS_DATA & CONTACT_CONFIG (phone/Zalo disabled)
    cursor.js           # Desktop custom cyberpunk cursor + magnetic button + pulse
    effects.js          # Hero canvas particles, reveal observer, HUD parallax
    main.js             # Bilingual engine, responsive popover navbar, tabs & filters
  assets/
    icons/
      favicon.svg       # DEEZZY SVG icon
  README.md
```

## Run Locally

Serve the folder via HTTP (required for ES modules):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Customizing Content

- **Projects / Lab Tracks:** Edit `PROJECTS_DATA` in `scripts/data.js` (statuses: `EXPERIMENTAL`, `IN PROGRESS`, `LEARNING`, `COMPLETED`).
- **Contacts:** Edit `CONTACT_CONFIG` in `scripts/data.js`. Phone and Zalo entries remain disabled (`enabled: false`) by default for privacy.
