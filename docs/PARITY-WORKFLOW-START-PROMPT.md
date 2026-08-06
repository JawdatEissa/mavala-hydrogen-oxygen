# Next-session start prompt — Mavala Hydrogen ↔ Remix parity (copy below the rule)

**Copy everything from `---START PROMPT---` through `---END PROMPT---` into a new Cursor chat when you want the same investigation + implementation discipline we used for the PDP gallery / product image fix.**

---

## ---START PROMPT---

### Role

You are working on **Mavala** storefront **parity**: the live target is **Shopify Hydrogen + Oxygen** in `mavala-hydrogen-oxygen` (all code changes go here). The **source of truth for behaviour, layout, and assets** is the **Remix** reference app in `mavala-hydrogen` (**read-only** — compare, port logic, never “guess” the UI).

Local paths:

- **Target (edit):** `Mavala_Project/mavala-hydrogen-oxygen`
- **Reference (read-only):** `Mavala_Project/legacy-reference/mavala-hydrogen`

### How to work (non-negotiable)

1. **Prove the discrepancy before coding**  
   - Compare **route + component + loader/data** in Oxygen vs Remix for the same URL or handle.  
   - State the **root cause** (e.g. “Oxygen only uses Storefront `product.images`; Remix merges `image-manifest.json` when the gallery is shorter”).

2. **Prefer porting proven Remix behaviour over reinventing**  
   - Find the exact Remix file(s) and branches (loader enrichment, manifest merge, filters, component flags).  
   - Reproduce the **same decision rules** on the server in Hydrogen where possible (loaders, `*.server.js`), then pass **normalized props** to UI.

3. **Respect bundled data the Remix app already uses**  
   - `app/data/image-manifest.json` (generated in Oxygen too; see `scripts/generate-image-manifest.mjs`)  
   - Scraped / catalog JSON consumed via `app/lib/scraped-products.server.js` (`findScrapedProductFlexible`, etc.)  
   - If Remix merges manifest + JSON + Shopify in a specific order, **mirror that order** so pixels and image **sets** match.

4. **Keep UI changes scoped**  
   - One focused module for merge rules (e.g. `pdp-gallery.server.js`).  
   - Route wires data; component receives `productHandle` + gallery array and branches like Remix (`useSpecialGridLayout`, shade vs product shots, `object-contain` vs `object-cover`).  
   - Follow **`.cursor/rules/product-image-rules.mdc`** when it applies; when it conflicts with Remix parity for a specific handle, **call that out** and match Remix for those handles.

5. **Verify**  
   - Run `npm run build` in `mavala-hydrogen-oxygen`.  
   - Manually check the reported URL + one regression case (e.g. “Shopify has *more* images than manifest — gallery must not be wrongly replaced”).

### What worked well (PDP / product images case study)

| Insight | Action |
|--------|--------|
| Same handle, different image **count** | Remix wasn’t “magic” — it **replaced** the visible gallery with **manifest paths** when `gallery_images` was missing or shorter than the manifest list. |
| Hydrogen `<Image>` vs local `/images/...` | Use Storefront image nodes only when `url` + `width` + `height` exist; otherwise `<img src={path}>` for manifest/local paths. |
| Deduping variant + product images | After merge, pass **`image={gallery[0]}`** and **`images={gallery.slice(1)}`** so the list isn’t built twice from variant + full product list. |
| Shade parent products | Port the **filename filter** that drops manifest entries matching shade number patterns so swatches don’t pollute the parent PDP. |
| Badge / cert images | Port **`filterCertificationImages`** (keywords in URL path) so the gallery matches Remix. |
| Layout parity | Optional **`productHandle`** on the gallery component to mirror Remix’s `ImageGallery` flags (special grid, scientifique-k scale, shade `maxHeight`, bio-colors exceptions). |

### Your task for this session

`<PASTE YOUR CONCRETE REQUEST HERE — e.g. route, screenshot, “Remix shows X, Hydrogen shows Y”, acceptance criteria>`

**Deliverables:** root-cause explanation, files touched, implementation that matches Remix rules where applicable, build green, short verification notes.

### Constraints

- Do **not** edit the Remix repo.  
- Do **not** expand scope to unrelated refactors.  
- Prefer **server-side data alignment** first, then minimal UI branching.

---END PROMPT---

---

## Optional one-liner (quick paste)

> Hydrogen Oxygen parity with Remix: read `mavala-hydrogen` for truth, implement only in `mavala-hydrogen-oxygen`. Find why Remix and Oxygen differ (loader + data + components), port the same rules (manifest/JSON/Shopify merge order), keep changes scoped, run `npm run build`, verify. Case study: PDP images — manifest merge + `pdp-gallery.server.js` + `ProductImage` + `products.$handle` loader.
