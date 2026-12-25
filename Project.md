# Team Navishka Website (`teamnavishka.in` & `teamnavishka.com`)

Static studio and portfolio website for **Team Navishka** (Yamulapalli Nandu Navadeep / `@Nandu45321`), built with semantic HTML5, local Pico.css v2.1.1, minimal token-driven CSS overrides, and zero-dependency vanilla JavaScript.

## Directory Layout

- `index.html` — Main landing page covering studio overview, 6 featured engineering builds with bespoke inline SVG architecture diagrams, interactive `<dialog>` specification modals, a filterable & searchable 16-project catalog table, engineering principles, FAQ disclosures, and contact links.
- `404.html` — Fallback error page matching the main stylesheet and theme tokens.
- `css/pico.cyan.min.css` — Local vendored copy of `@picocss/pico@2.1.1` (`pico.cyan.min.css`).
- `css/app.css` — Minimal overrides exclusively for capabilities Pico does not provide out of the box (multi-row responsive `.card-grid`, `.tags` badges, `.project-visual` 16:9 SVG frame, `.skip-link`, responsive `popover` navbar layout, `<dialog>` scroll containment, and color-scheme meta synchronization). Zero hardcoded colors; all theming derives from `--pico-*` CSS variables.
- `js/app.js` — Vanilla JS controller handling two-state system-aware light/dark theme toggle with FOUC prevention, `ResizeObserver`-measured responsive popover navbar, live category + search filtering for the 16-project catalog, native `<dialog>` triggers + Safari `closedby="any"` light-dismiss fallback, and clipboard email copy.
- `assets/favicon.svg` — Adaptive geometric SVG emblem supporting light and dark color schemes.
- `robots.txt` & `sitemap.xml` — Search indexing metadata for `teamnavishka.com` and `teamnavishka.in`.

## Verified Project Inventory Referenced (`~/Projects`)

All featured systems and catalog entries are sourced directly from existing repositories and workspaces under `~/Projects`:

1. **Dubbodu** (`~/Projects/godot/Dubbodu`) — Godot 4 campus digital twin (vector indoor maps, 360° panoramas, Cloudflare R2, Firebase, Android/iOS).
2. **Spatial & AES-256 Pipeline** (`~/Projects/godot/Dubbodu/tools`, `~/Projects/pano`, `~/Projects/godot/Godot Secure AES-256 Universal v6.py`) — OpenCV floor-plan vectorizer, React + Vite + Pannellum node map editor, tiered WebP R2 publisher, and Godot export AES-256 scrambler.
3. **StockCurve** (`~/Projects/StockCurve`) — NSE/BSE Nifty 500 sketch-based pattern search engine with SSE streaming stages, FFT matching, and PyTorch Siamese neural matcher.
4. **NIFTY Options ML** (`~/Projects/Kaggle/trading-ml`) — Walk-forward XGBoost options pipeline with Black-Scholes Greeks, triple-barrier labeling, and NSE cost-modeled backtesting.
5. **Codessey Arena Engines** (`~/Projects/Game-level-1`, `~/Projects/Hackathon-Round-3`) — *Pipeline Puzzle* 200×200 grid JSON-IPC engine and *Clash Royale 1v1 Autonomous Arena* for CCIT IISER TVM.
6. **Potato? (HUM312)** (`~/Projects/Humanities-5`) — 323s real-time 1080p60 zero-asset programmatic 2D animated essay using HTML5 Canvas, Rough.js, Tone.js, GSAP, and MediaRecorder.
7. **Additional Catalog Projects**: Freshers' Campus Map (`~/Projects/map`), STC IISER TVM Portal (`~/Projects/IISER3/Learn/stc-website`), FloatChat (`~/Projects/IISER3/FloatChat/floatchat-llm`), 1D Fluid Diffusion & Physics Labs (`~/Projects/Physics`, `~/Projects/Off`), Quantum Speed Limit & DSC212 (`QuantumSpeedLimit`, `DSC212`), ROCm GPU Lab & Compose Stacks (`~/Projects/IISER3/TestOfGpu`, `~/Projects/Docker`), Kotlin Coroutines (`~/Projects/Kotlint-Coroutines-andForward`), and Rust Workspace (`~/Projects/Rust`).

## Browser & Accessibility Verification Notes

- Visual verification conducted in headless Firefox across Light and Dark system themes on desktop (`1440px`) and narrow mobile (`390px`) viewports.
- Confirmed zero external CDN requests, valid local asset paths, matching `<dialog>` trigger/target IDs, and WCAG-compliant contrast via Pico's `cyan` theme tokens.
- Verified CSS specificity against Pico v2.1.1 defaults (`ul li { list-style: square; }`, `.outline:is(:hover, :active, :focus)`, and `.hero-actions` flex alignment across `a[role="button"]` and `<button>`).
