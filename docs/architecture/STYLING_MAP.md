# Styling & Light/Dark Theme Map — Nordic Slate

- **Pre-paint Theme Bootstrap:** `index.html` reads `localStorage.getItem("ns_theme_preference")` (or `prefers-color-scheme`) and sets `data-theme="light" | "dark"` before React mounts, eliminating theme flash.
- **Design Tokens (`src/styles/tokens.css`):**
  - **Light Mode (`[data-theme="light"]`):** `--ns-bg: #f8fafc`, `--ns-surface: #ffffff`, `--ns-border: #e2e8f0`, `--ns-primary: #2563eb`, `--ns-text: #0f172a`.
  - **Dark Mode (`[data-theme="dark"]`):** `--ns-bg: #0b1120`, `--ns-surface: #111827`, `--ns-border: #1f2937`, `--ns-primary: #38bdf8`, `--ns-text: #f1f5f9`.
- **Global Styles (`src/styles/global.css`):** Houses header glassmorphism, button variants, `ns-card`, `ns-chip`, `ns-directory-layout`, `ns-detail-layout`, `ns-skeleton`, `ns-marquee-wrap`, and `ns-toast-stack`.
