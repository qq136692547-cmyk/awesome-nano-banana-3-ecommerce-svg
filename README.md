# Awesome Nano Banana 3 E-Commerce & Layered SVG (`svg_layering`)

Production-ready prompts, verified Gemini API unit-economics benchmarks, and live-editable layered `.svg` examples for **Google Gemini Nano Banana 3 (`gemini-nano-banana-3`)**, released **December 8, 2026**.

Built for cross-border TikTok Shop operators, Shopify merchants, e-commerce agencies, and automation engineers migrating from static PSD retouching and `$49/mo` photo SaaS subscriptions to deterministic `svg_layering` + Batch API pipelines.

- **Interactive Nano Banana 3 Cost Calculator & Guide**: [Nano Banana 3 for TikTok Shop Product Photos & Unit-Economics Calculator (TTCalc.shop)](https://ttcalc.shop/blog/nano-banana-3-tiktok-shop-product-photos-2026/)
- **TikTok Shop Profit Calculator**: [TikTok Shop Profit & Unit-Economics Calculator (TTCalc.shop)](https://ttcalc.shop/tools/tiktok-profit-calculator/)
- **Full Commercial Studio Kit ($12 Buyout)**: [Nano Banana 3 E-Commerce & Layered SVG Studio Kit on Gumroad](https://dengli.gumroad.com/l/skudvt) (50-template prompt matrix, full multi-command Node.js ESM CLI, Batch `.jsonl` exporter, offline HTML+SVG audit ledger, and `9/9` automated tests)
- **TikTok Shop Seller Guides & Tools**: [TTCalc.shop Blog](https://ttcalc.shop/blog/) · [TTCalc.shop Home](https://ttcalc.shop/)
- **Author Hub**: [qq136692547-cmyk.github.io](https://qq136692547-cmyk.github.io/)

---

## Key `gemini-nano-banana-3` Capabilities Covered Here

1. **In-Image Copy Localization & Translation**: Convert 1688 / Chinese supplier spec sheets into US, UK, or Southeast Asia (SEA) English product heroes while preserving product geometry and lighting.
2. **Native Scene Decomposition**: Split composite product photos into clean inpainted backgrounds, hairline-accurate native RGBA alpha product cutouts, and extracted text layers in a single pass.
3. **Layered SVG (`svg_layering` / `SVG_LAYERING`)**: Generate self-contained `.svg` deliverables with semantic `<g id="layer-*">` groups, locked brand HEX palettes, named font locks, and live editable `<text>` nodes—letting you swap currencies, shipping badges, and seasonal promos offline for `$0.00`.
4. **1K / 2K Native to 8K Upscaling**: Start cheap at 1K Standard or 1K Batch API for catalog SKU testing, and upscale hero winners up to 8K print/billboard resolution.

---

## Verified Cost Benchmark (`gemini-nano-banana-3`, Dec 8, 2026)

All figures below use official Gemini API Paid-Tier rates as of December 8, 2026:

| Metric / Tier | Official Rate | Notes |
| :--- | :--- | :--- |
| **Model ID** | `gemini-nano-banana-3` | Gemini API paid tier |
| **Input (Text / Image / Video)** | `$1.50 / 1M tokens` | Prompt text + reference product imagery |
| **Output (Text & Thinking / SVG XML)** | `$7.50 / 1M tokens` | Applies to reasoning + `<svg>` XML text nodes |
| **Output (Standard Image)** | `$30.00 / 1M tokens` | Baseline raster image output rate |
| **1K Image (Standard)** | `$0.0336 / image` | ~1,120 output tokens at `$30.00/1M` |
| **1K Image (Batch API)** | `$0.0168 / image` | ~50% Batch API discount |
| **8K Upscale Image** | `up to $0.3402 / image` | High-res flagship hero upscaling |
| **Layered SVG (`svg_layering`)** | Standard Text + Image rates | No extra surcharge tier (`$7.50/1M` text + `$30.00/1M` image) |

### 20-SKU Monthly Catalog ROI (`20 SKUs x 8 images/SKU = 160 images/mo`, `150 units/SKU = 3,000 units/mo`)

| Production Workflow | Monthly Cost | Savings vs. Freelance (`$15/SKU` = `$300/mo`) | Savings vs. Photo SaaS (`$49/mo`) | Margin Lift / Unit (vs. `$300/mo`) |
| :--- | :--- | :--- | :--- | :--- |
| **Nano Banana 3 — 1K Batch API** | **`$2.69`** (`$2.6880`) | **`$297.31` (99.1%)** | **`$46.31` (94.5%)** | **`+$0.0991 / unit`** |
| **Nano Banana 3 — 1K Standard** | **`$5.38`** (`$5.3760`) | **`$294.62` (98.2%)** | **`$43.62` (89.0%)** | **`+$0.0982 / unit`** |
| **Nano Banana 3 — 8K Upscale** | **`$54.43`** (`$54.4320`) | **`$245.57` (81.9%)** | `-$5.43` (max 8K) | **`+$0.0819 / unit`** |
| **Photo SaaS Flat Plan** | `$49.00` | `$251.00` | Baseline | `+$0.0837 / unit` |
| **Freelance Retouching (`$15/SKU`)** | `$300.00` | Baseline | `-$251.00` | `$0.0000 / unit` |

Run your own SKU margin math interactively in the [Nano Banana 3 SKU Cost & Margin Calculator on TTCalc.shop](https://ttcalc.shop/blog/nano-banana-3-tiktok-shop-product-photos-2026/#unit-economics-calc) or locally via Node.js (`examples/nb3-quickstart.mjs`).

---

## Visual Showcase

| 1688 CN-to-US Localization Workflow | Native 3-Layer Scene Decomposition |
| :---: | :---: |
| ![1688 CN to US TikTok Shop Localization](assets/01-localization-1688-to-us.png) | ![Native Scene Decomposition](assets/02-scene-decomposition.png) |

| `svg_layering` HEX-Locked Badge & UI Card | US / UK / SEA Adaptation & Unit Cost Chart |
| :---: | :---: |
| ![Layered SVG Promo Badge and Brand Card](assets/03-svg-layering-badge-card.png) | ![Multi-Market Scene Adaptation and Cost Benchmark](assets/04-multimarket-unit-cost.png) |

---

## Layered SVG (`svg_layering`) Architecture & Quickstart

Instead of baking promo text into flattened JPEGs (which forces an expensive re-render whenever a price, currency, or shipping claim changes), `svg_layering` structures deliverables into deterministic XML layers:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <g id="layer-background">...</g>
  <g id="layer-header-bar">
    <text id="badge-market" font-family="Inter, Arial, sans-serif" fill="#FFFFFF">US TIKTOK SHOP HERO</text>
    <text id="badge-price" font-family="JetBrains Mono, monospace" fill="#0F766E">ONLY $24.90 FREE SHIP</text>
  </g>
  <g id="layer-product-stage">...</g>
  <g id="layer-typography">...</g>
  <g id="layer-kpi-footer">...</g>
</svg>
```

### Run the Zero-Dependency Quickstart (Node.js >= 18)

No `npm install` or API key is required to run the included SKU ROI calculator and offline SVG localization demo:

```bash
git clone https://github.com/qq136692547-cmyk/awesome-nano-banana-3-ecommerce-svg.git
cd awesome-nano-banana-3-ecommerce-svg
node examples/nb3-quickstart.mjs
```

Optional flags:

```bash
# Custom SKU volume
node examples/nb3-quickstart.mjs --skus 50 --images 10 --units 200

# Write localized UK SVG output to a file
node examples/nb3-quickstart.mjs --out ./out/uk-hero-badge.svg
```

### Included Live-Editable SVG Templates (`examples/`)

- [`examples/hero-badge-card.svg`](examples/hero-badge-card.svg) — `800x800` TikTok Shop hero card with 5 semantic `<g id="layer-*">` groups, 11 editable `<text>` nodes, and `#0052CC` / `#0F766E` HEX locks.
- [`examples/product-callout-badge.svg`](examples/product-callout-badge.svg) — `800x560` 3C electronics spec-callout panel with 3 numbered feature badges and monospace specs.
- [`examples/multimarket-offer-banner.svg`](examples/multimarket-offer-banner.svg) — `960x420` multi-market checkout banner comparing US (`$19.90 USD`), UK (`GBP 15.99`), and SEA (`SGD 24.90`) offers.

---

## 12 Free Tested `gemini-nano-banana-3` E-Commerce & `svg_layering` Prompts

Copy and adapt these prompts directly in Google AI Studio, the Gemini API, or Batch `.jsonl` pipelines. Replace `[BRACKETED]` placeholders with your SKU values.

### A. 1688 / Supplier Localization (1–3)

1. **1688 Raw Spec Sheet to US TikTok Shop 1:1 Hero**
   ```text
   Inpaint and remove all source Chinese supplier labels, MOQ tags, and factory lot codes from [PRODUCT_NAME]. Preserve original product silhouette, material specular reflections, and contact shadow on a #FFFFFF seamless cyclorama backdrop. Render clean US English packaging copy '[NET_VOLUME_OZ]' in Inter Bold (#0D1117) and add a top-right pill badge '[CTA_BADGE]' locked to #0052CC with #FFFFFF text. Output 1K 1:1.
   ```

2. **Metric-to-Imperial Kitchen Dimension Callout**
   ```text
   Keep the stainless steel [PRODUCT_NAME] unchanged on a #F8F9FA studio surface. Erase source metric callouts and draw hairline #0052CC dimension guides displaying '[IMPERIAL_HEIGHT]' and '[CAPACITY_OZ]'. Lock all measurement labels in JetBrains Mono 600 (#0D1117) with zero extra decorative props. Output 1K 1:1.
   ```

3. **3C Electronics Port & Wattage Diagram Translation**
   ```text
   Translate all non-English port annotations on [PRODUCT_NAME] into concise US technical callouts: '[PORT_1_SPEC]', '[PORT_2_SPEC]', and '[TOTAL_WATTAGE]'. Maintain crisp metallic chamfers on a #F1F5F9 backdrop, locking badge fills to #0F766E and typography to JetBrains Mono Bold. Output 1K 4:5.
   ```

### B. Native Scene Decomposition & RGBA Transparency (4–6)

4. **Single-Pass 3-Layer Scene Split**
   ```text
   Apply Native Scene Decomposition to this composite [PRODUCT_NAME] photo. Output three cleanly separated components: (1) an occlusion-free inpainted studio backdrop with all objects and cast shadows reconstructed, (2) a hairline-accurate native RGBA transparent product cutout with zero white halo fringe, and (3) isolated editable copy layers.
   ```

5. **Native RGBA Cutout for Multi-Platform Bundle Compositing**
   ```text
   Extract [PRODUCT_NAME] onto a true native RGBA transparent canvas (alpha = 0 background). Preserve translucent glass edges, fine bristles, and subtle specular highlights with zero checkerboard artifacts or edge haloing so it composites cleanly onto dark (#0D1117) or daylight (#F8F9FA) surfaces.
   ```

6. **Background Inpaint & Studio Lighting Relight**
   ```text
   Decompose [PRODUCT_NAME] from its cluttered tabletop background, inpaint a clean warm-neutral travertine pedestal surface (#F8F9FA), and add soft directional 45-degree key lighting with realistic contact shadows beneath the base. Keep product label text 100% legible and unmodified.
   ```

### C. Layered SVG (`svg_layering`) & HEX-Locked Brand UI (7–9)

7. **Promo Hero Card (`svg_layering` with `<g>` & `<text>`)**
   ```text
   Enable svg_layering. Generate an 800x800 self-contained SVG e-commerce hero card for [PRODUCT_NAME] organized into semantic groups: <g id="layer-background">, <g id="layer-header-bar">, <g id="layer-product-stage">, and <g id="layer-kpi-footer">. Lock brand HEX tokens strictly to #0052CC (primary), #0F766E (accent), and #0D1117 (ink). Every headline, price, and CTA must be a live editable <text id="..."> node in Inter or JetBrains Mono.
   ```

8. **3-Feature Spec Comparison Card (`svg_layering`)**
   ```text
   Enable svg_layering. Build an 800x560 product callout SVG for [PRODUCT_NAME] with three numbered spec cards (<text id="spec-1-title">, <text id="spec-2-title">, <text id="spec-3-title">) and concise 1-line descriptions. Lock palette to #FFFFFF card surfaces, #0052CC borders, and #334155 body ink so copy can be localized offline via XML without re-rendering.
   ```

9. **Multi-Currency Checkout Offer Banner (`svg_layering`)**
   ```text
   Enable svg_layering. Render a 960x420 horizontal conversion banner containing three side-by-side market offer tiles (<g id="layer-offer-cards">) for US ($[US_PRICE] USD), UK (GBP [UK_PRICE]), and SEA (SGD [SEA_PRICE]) with live <text id="..."> nodes for price and shipping speed. Use #0D1117 dark header gradient with #F8FAFC offer cards.
   ```

### D. Multi-Market Adaptation & 8K Flagship Upscale (10–12)

10. **US vs. UK vs. SEA Lifestyle Scene Swap**
    ```text
    Keep the exact RGBA cutout of [PRODUCT_NAME] locked in center frame and swap only the surrounding environment for [TARGET_MARKET]: (US) bright quartz kitchen counter with morning sunlight; (UK) cozy oak breakfast tray flatlay with ceramic mug; (SEA) clean modern condo counter with cool tropical daylight. Preserve brand label colors #0052CC and #0F766E.
    ```

11. **9:16 TikTok Shop Video Cover Frame (Safe-Zone Locked)**
    ```text
    Compose a 9:16 vertical TikTok Shop video cover for [PRODUCT_NAME] keeping the top 18% and bottom 28% clear of critical copy to respect mobile UI overlays. Place bold hook '[HOOK_TEXT]' at y=24% in Inter ExtraBold (#FFFFFF on #0D1117 pill) and center the product on a clean #F1F5F9 studio stage.
    ```

12. **8K Flagship Hero Upscale (`1K` Winner -> `8K` Master)**
    ```text
    Upscale this approved 1K [PRODUCT_NAME] studio hero to 8K master resolution. Sharpen micro-textures (brushed aluminum grain, embossed foil seal, matte paper fiber) and crisp typography edges without inventing extra props or altering HEX palette #0052CC / #0F766E.
    ```

---

## Commercial Studio Kit (Optional)

Need the complete **50-template structured prompt matrix** (`hero-localization`, `scene-decomposition`, `svg-layering`, `multimarket-adaptation`, `compliance-packaging`), full multi-command Node.js ESM CLI (`compile-prompts`, `svg-localize`, `roi`, `batch-jsonl`, `audit-report`, live `generate`), automated `node:test` suite, and offline HTML+SVG audit ledger?

Get the complete standalone kit with zero npm dependencies (`$12` one-time buyout): **[Nano Banana 3 E-Commerce & Layered SVG Studio Kit on Gumroad](https://dengli.gumroad.com/l/skudvt)**. Everything in this repo—the MIT-licensed quickstart script, 3 layered `.svg` templates, 4 architecture visuals, 12 free prompts, and the [free TikTok Shop calculators on TTCalc.shop](https://ttcalc.shop/tools/tiktok-profit-calculator/)—remains 100% open and free to run.

---

## License

MIT License — see [`LICENSE`](LICENSE).
