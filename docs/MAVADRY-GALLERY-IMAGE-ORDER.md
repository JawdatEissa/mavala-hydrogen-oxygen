# Mavadry gallery — wrong hero image (fixed 2026-09-05)

## Symptoms

- `/nail-care` (Nail Beauty tab): the Mavadry tile rendered the generic
  `/category-nail-care.png` "NAIL CARE" hand banner instead of a packshot.
- `/products/mavadry`: the hero was the Mavadry + Oil Seal Dryer lifestyle
  flat-lay, and image 2 was the *same* photo again. The grey-background
  packshot never appeared.

## Causes

Two separate problems, both stemming from the same change.

### 1. CDN URLs in `PRODUCT_IMAGE_ORDER_OVERRIDES`

`scripts/generate-image-manifest.mjs` pinned mavadry's gallery to absolute
`https://cdn.shopify.com/...` URLs. Two things break when a manifest entry is
not a `/images/...` public-folder path:

- `ProductCard.getProductImage()` treats `local_images[0]` as a public-folder
  path and prefixes `/`, producing `https://mavala.ca/https://cdn.shopify.com/...`
  → 404 → the `onError` handler swaps in `/category-nail-care.png`. That is the
  hand banner seen on every listing page.
- `scripts/trim-oxygen-client-assets.mjs` keeps only files the manifest
  references, so `public/images/mavadry/` was stripped from the Oxygen deploy
  entirely (all four files returned 404 in production).

### 2. The Shopify file `02_Mavadry_5ml.jpg` holds the wrong photo

On the Shopify CDN, `02_Mavadry_5ml.jpg?v=1780209010` is a duplicate of
`02_Mavadry_and_Oil_Seal_Dryer.jpg?v=1780209656` — the lifestyle flat-lay, not
the 5 ml packshot its name implies. Because it sat first in both the manifest
and `all_products_new.json → gallery_images`, it became the PDP hero and the
gallery showed the same photo twice.

`buildPdpGallery()` prefers `scraped.gallery_images` over the manifest unless
the manifest is *longer*, so the PDP kept using the catalog JSON even after the
manifest was corrected — both files have to agree.

## Fix

Gallery order is now, in `scripts/generate-image-manifest.mjs` (override),
`app/data/image-manifest.json` (generated) and `all_products_new.json`
(`images`, `gallery_images`, `local_images`) — all three in sync:

1. `/images/mavadry/01_Mava-Dry.png` — 10 ml bottle + carton on grey (hero)
2. `/images/mavadry/02_Mavadry+and+Oil+Seal+Dryer.jpg` — lifestyle composite
3. `/images/mavadry/02_Mavadry+5ml.jpg` — 5 ml blister card

`02_Mavadry+and+Oil+Seal+Dryer.jpg` was 3568×3568 / 6.5 MB; resized to
1600×1600 @ q85 (286 KB) so it is safe to ship from `public/`.

## Rules to keep

- **Never put an absolute URL in `PRODUCT_IMAGE_ORDER_OVERRIDES`.** Only
  `/images/<slug>/<file>` paths. Copy the asset into `public/images/<slug>/`
  first if it only exists on the Shopify CDN.
- **Hero is always the `01_*` grey-background packshot.** `02_*` files are
  secondaries.
- When changing a product's gallery, update the manifest override *and*
  `all_products_new.json` (both `app/data/` and `public/data/`), or the PDP and
  the listing tiles will disagree.
- Keep `public/images/**` assets under ~500 KB; the Oxygen deploy uploads every
  retained file.

## Still open (Shopify admin, not the app)

The Shopify product `mavadry` still has the mislabelled `02_Mavadry_5ml.jpg`
(wrong photo) as media #1. The storefront no longer reads it, but Google
Shopping and any Shopify-native surface will. Reorder/replace it in admin.
