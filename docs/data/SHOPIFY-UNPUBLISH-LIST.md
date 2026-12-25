# Shopify — products to unpublish

**Date:** 2026-08-09  
**Count:** 103  
**Context:** [CRAWL-HYGIENE-404-410-REDIRECTS.md](../CRAWL-HYGIENE-404-410-REDIRECTS.md)


## What to do

**Unpublish — do not delete.** In Shopify admin → Products → select → **Bulk actions → Unpublish** (or clear the sales channel under *Publishing* on each product). Deleting destroys order history and review associations; unpublishing removes them from the Storefront API, which is all that is needed here.

The storefront already returns **410 Gone** for every handle below, so nothing breaks while you work through the list. Unpublishing removes them from Shopify's generated sitemap at the source, so the app-side filter stops being the only thing holding the line.

> ### Do NOT unpublish the zero-stock Mini Color families
>
> `blue-shades`, `brown-shades`, `charming`, `chili-spice`, `dash-splash`, `eclectic-colors`, `first-class`, `flower-magic`, `i-love-mini-colors`, `mini-color`, `the-basics`, `twist-shine`, `yellow-shades`
>
> These are **out of stock, not discontinued**. They are already excluded from the sitemap and return 404 + noindex. Unpublishing them would remove them from the Storefront API and break the collection cards on `/color`, and you would have to re-publish and re-earn rankings when they restock.

---

## Automated option

`scripts/unpublish-retired-products.mjs` does the whole list via the Admin API.

**One scope must be added first:** `write_publications`

The app already has `read_products`, `read_publications` and `write_products` (see [SHOPIFY-LIVE-CUSTOM-APP-SCOPES-BACKUP.md](../SHOPIFY-LIVE-CUSTOM-APP-SCOPES-BACKUP.md)). `publishableUnpublish` needs write access to publications, which is not in that set. Add it to the custom app, release a new version, then approve the new permission in Shopify admin.

```bash
npm run shopify:unpublish-retired          # dry run — shows the plan, writes nothing
npm run shopify:unpublish-retired:apply    # execute
```

Safety properties:

- **Dry run is the default.** Nothing is written without `--apply`.
- **The 13 zero-stock families are a hard block**, not a preference — the script exits if one ever appears on the retired map.
- **Reversible.** Every applied run writes `scripts/logs/unpublish-<timestamp>.json` recording which publications each product was removed from, *before* mutating. Replay it with `--rollback <logfile>`.
- Handles Shopify's cost-based throttling with exponential backoff, and tells you exactly which scope is missing if it gets an access-denied.

`--archive` additionally sets products to `ARCHIVED`. Optional, needs `write_products`, and rollback restores the previous status.

---

## Nail Polish Collections (24)

| Handle | Product | 301 target |
|---|---|---|
| `bio-colors` | Bio Colors *(hidden family)* | `/color` |
| `blush-colors` | Blush Color'S *(hidden family)* | `/color` |
| `bubble-gum` | Bubble Gum *(hidden family)* | `/color` |
| `chill-relax` | Chill & Relax *(hidden family)* | `/color` |
| `color-block` | Color Block *(hidden family)* | `/color` |
| `color-vibe` | Color Vibe *(hidden family)* | `/color` |
| `cosmic` | Cosmic *(hidden family)* | `/color` |
| `cyber-chic` | Cyber Chic *(hidden family)* | `/color` |
| `delight` | Delight *(hidden family)* | `/color` |
| `digital-art` | Digital Art *(hidden family)* | `/color` |
| `heritage` | Heritage *(hidden family)* | `/color` |
| `iconic` | Iconic *(hidden family)* | `/color` |
| `neo-nudes` | Neo Nudes *(hidden family)* | `/color` |
| `new-look` | New Look *(hidden family)* | `/color` |
| `pastel-fiesta` | Pastel Fiesta *(hidden family)* | `/color` |
| `pop-wave` | Pop Wave *(hidden family)* | `/color` |
| `prismatic` | Prismatic *(hidden family)* | `/color` |
| `sofuture` | So Future *(hidden family)* | `/color` |
| `solaris` | Solaris *(hidden family)* | `/color` |
| `tandem` | Tandem *(hidden family)* | `/color` |
| `terra-topia` | Terra Topia Colors *(hidden family)* | `/color` |
| `timeless` | Timeless Colors *(hidden family)* | `/color` |
| `whisper` | Whisper Colors *(hidden family)* | `/color` |
| `yummy` | Yummy Colors *(hidden family)* | `/color` |

## Gift Sets (13)

| Handle | Product | 301 target |
|---|---|---|
| `a-rose-by-any-other-name` | A Rose By Any Other Name | `/collections/gifts` |
| `cube` | 4 Color'S Cube | `/collections/gifts` |
| `delightful` | Delightful Kit | `/collections/gifts` |
| `gift-card` | Gift Card | `/collections/gifts` |
| `healthy-glow-kit` | The Essentials Healthy Glow Kit | `/collections/gifts` |
| `magic-tree` | Christmas Magic Tree Kit | `/collections/gifts` |
| `mini-colors-collection-set` | Mini Color'S Collection Set | `/collections/gifts` |
| `mini-manicure-coffret` | Mini Manicure Coffret | `/collections/gifts` |
| `multi-moisturizing-kit` | The Essentials Multi-Moisturizing Kit | `/collections/gifts` |
| `nutri-elixir-kit-e6dml` | Chronobiology The Secret Of Youth Kit | `/collections/gifts` |
| `perfect-manicure` | Perfect Manicure Kit | `/collections/gifts` |
| `post-artificial-kit` | Post Artificial Nails Kit | `/collections/gifts` |
| `professional-manicure-tray` | Professional Manicure Tray | `/collections/gifts` |

## Manicure Essentials (12)

| Handle | Product | 301 target |
|---|---|---|
| `baby-nail-scissors` | Baby Nail Scissors | `/nail-care` |
| `clippers` | Nail Clippers | `/nail-care` |
| `cuticle-nippers` | Cuticle Nippers | `/nail-care` |
| `french-manicure-stickers` | French Manicure Sticker Guides | `/nail-care` |
| `manicure-bowl` | Manicure Bowl | `/nail-care` |
| `manicure-pill` | Manicure Pill | `/nail-care` |
| `nail-brush` | Nail Brush | `/nail-care` |
| `nail-nippers` | Nail Nippers | `/nail-care` |
| `scissors` | Nail Scissors | `/nail-care` |
| `star-top-coat` | Star Top Coat | `/nail-care` |
| `straight-cuticle-scissors` | Cuticle Scissors | `/nail-care` |
| `toenail-nippers` | Toenail Nippers | `/nail-care` |

## Eye Colour (9)

| Handle | Product | 301 target |
|---|---|---|
| `cosmetic-pencil-sharpener` | Cosmetic Pencil Sharpener | `/eye-beauty` |
| `duo-satin-eye-shadow-powder` | Duo Satin Eyelid Powder | `/eye-beauty` |
| `eye-base` | Eye Base | `/eye-beauty` |
| `eye-shadow-crayon` | Eye Shadow Crayon | `/eye-beauty` |
| `khol-kajal-eye-contour-pencil` | Khol-Kajal Eye Contour Pencil | `/eye-beauty` |
| `liquid-eye-liner` | Liquid Eye Liner | `/eye-beauty` |
| `satin-eyelid-powder` | Satin Eyelid Powder | `/eye-beauty` |
| `silky-eye-shadow-waterproof` | Silky Eye Shadow Waterproof | `/eye-beauty` |
| `soft-khol-pencil` | Soft Khol Eye Contour Pencil | `/eye-beauty` |

## Skincare (9)

| Handle | Product | 301 target |
|---|---|---|
| `chronobiological-cream` | Chronobiological Day Cream | `/face-lips` |
| `chronobiological-serum` | Chronobiological Day Serum | `/face-lips` |
| `healthy-glow-cream` | Vitalizing Healthy Glow Day Cream | `/face-lips` |
| `healthy-glow-serum` | Vitalizing Healthy Glow Serum | `/face-lips` |
| `nutrition-absolute-night-balm` | Anti-Age Nutrition Absolute Night Balm | `/face-lips` |
| `nutrition-essential-serum` | Anti-Age Nutrition Essential Serum | `/face-lips` |
| `nutrition-ultimate-cream` | Anti-Age Nutrition Ultimate Cream | `/face-lips` |
| `snow-mask` | Multi-Moisturizing Snow Mask | `/face-lips` |
| `time-release-system` | Time Release System Night Care | `/face-lips` |

## Complexion (8)

| Handle | Product | 301 target |
|---|---|---|
| `bb-cream` | Bb Cream | `/face-lips` |
| `dream-foundation` | Dream Foundation | `/face-lips` |
| `kabuki-brush` | Kabuki Brush | `/face-lips` |
| `magic-powder` | Magic Powder | `/face-lips` |
| `mavalia-concealer` | Perfect Concealer | `/face-lips` |
| `pressed-powder` | Pressed Powder | `/face-lips` |
| `serum-foundation` | Serum Foundation | `/face-lips` |
| `wet-and-dry-powder` | Wet And Dry Powder | `/face-lips` |

## Makeup Removers (6)

| Handle | Product | 301 target |
|---|---|---|
| `bi-phase-make-up-remover` | Total Bi-Phase Makeup Remover | `/eye-beauty` |
| `eye-make-up-remover-lotion` | Remover Lotion | `/eye-beauty` |
| `makeup-corrector` | Makeup Corrector Pen | `/eye-beauty` |
| `micellar-water` | Alpine Softness Micellar Water | `/eye-beauty` |
| `remover-gel` | Remover Gel | `/eye-beauty` |
| `remover-pads` | Eye Makeup Remover Pads | `/eye-beauty` |

## Eyebrows & Lashes (4)

| Handle | Product | 301 target |
|---|---|---|
| `creamy-mascara` | Creamy Mascara | `/eye-beauty` |
| `eyebrow-pencil` | Eyebrow Pencil | `/eye-beauty` |
| `lash-party` | Lash Party Pouch | `/eye-beauty` |
| `straight-tweezers` | Gold Tip Tweezers | `/eye-beauty` |

## Hand care (4)

| Handle | Product | 301 target |
|---|---|---|
| `cotton-gloves` | Cotton Gloves | `/hand-care` |
| `mava-clear` | Mava-Clear | `/hand-care` |
| `rejuvinating-mask` | Rejuvenating Mask | `/hand-care` |
| `repairing-night-cream` | Repairing Night Cream | `/hand-care` |

## Lip Colour (4)

| Handle | Product | 301 target |
|---|---|---|
| `lip-gloss` | Lip Gloss | `/face-lips` |
| `lip-liner-pencil` | Lip Liner Pencil | `/face-lips` |
| `lip-shine` | Lip-Shine Lipstick | `/face-lips` |
| `mavalip-lipstick` | Mavalip Lipstick | `/face-lips` |

## Foot Care (2)

| Handle | Product | 301 target |
|---|---|---|
| `extra-soft-foot-care` | Extra Soft Foot Care Duo Pack | `/foot-care` |
| `pedi-pads` | Pedi-Pads | `/foot-care` |

## Nail Polish Removers (2)

| Handle | Product | 301 target |
|---|---|---|
| `correcteur-pen` | Correcteur Pen | `/nail-care` |
| `pink-nail-polish-remover` | Pink Nail Polish Remover | `/nail-care` |

## Cuticle Care (1)

| Handle | Product | 301 target |
|---|---|---|
| `cuticle-care` | Cuticle Care Kit | `/nail-care` |

## Hair & Body (1)

| Handle | Product | 301 target |
|---|---|---|
| `tanoa-oil-tiare` | Tanoa Hair & Body Oil | `/hand-care` |

## Nail Colour (1)

| Handle | Product | 301 target |
|---|---|---|
| `10ml-bottles` | 10Ml Size Bottles | `/color` |

## Nail Repair (1)

| Handle | Product | 301 target |
|---|---|---|
| `mavala-scientifique-pen` | Mavala Scientifique Pen | `/nail-care` |

## (not in catalogue) (2)

| Handle | Product | 301 target |
|---|---|---|
| `intensive-serum` | Intensive Serum | `/face-lips` |
| `toning-lotion-pore-detox` | Toning Lotion Pore Detox | `/face-lips` |

---

## Plain handle list (for copy-paste / bulk search)

```
10ml-bottles
a-rose-by-any-other-name
baby-nail-scissors
bb-cream
bi-phase-make-up-remover
bio-colors
blush-colors
bubble-gum
chill-relax
chronobiological-cream
chronobiological-serum
clippers
color-block
color-vibe
correcteur-pen
cosmetic-pencil-sharpener
cosmic
cotton-gloves
creamy-mascara
cube
cuticle-care
cuticle-nippers
cyber-chic
delight
delightful
digital-art
dream-foundation
duo-satin-eye-shadow-powder
extra-soft-foot-care
eye-base
eye-make-up-remover-lotion
eye-shadow-crayon
eyebrow-pencil
french-manicure-stickers
gift-card
healthy-glow-cream
healthy-glow-kit
healthy-glow-serum
heritage
iconic
intensive-serum
kabuki-brush
khol-kajal-eye-contour-pencil
lash-party
lip-gloss
lip-liner-pencil
lip-shine
liquid-eye-liner
magic-powder
magic-tree
makeup-corrector
manicure-bowl
manicure-pill
mava-clear
mavala-scientifique-pen
mavalia-concealer
mavalip-lipstick
micellar-water
mini-colors-collection-set
mini-manicure-coffret
multi-moisturizing-kit
nail-brush
nail-nippers
neo-nudes
new-look
nutri-elixir-kit-e6dml
nutrition-absolute-night-balm
nutrition-essential-serum
nutrition-ultimate-cream
pastel-fiesta
pedi-pads
perfect-manicure
pink-nail-polish-remover
pop-wave
post-artificial-kit
pressed-powder
prismatic
professional-manicure-tray
rejuvinating-mask
remover-gel
remover-pads
repairing-night-cream
satin-eyelid-powder
scissors
serum-foundation
silky-eye-shadow-waterproof
snow-mask
soft-khol-pencil
sofuture
solaris
star-top-coat
straight-cuticle-scissors
straight-tweezers
tandem
tanoa-oil-tiare
terra-topia
time-release-system
timeless
toenail-nippers
toning-lotion-pore-detox
wet-and-dry-powder
whisper
yummy
```

Machine-readable: [`shopify-unpublish-2026-08-09.csv`](./shopify-unpublish-2026-08-09.csv)
