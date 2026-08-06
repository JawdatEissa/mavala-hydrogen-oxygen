# Hero video crop investigation report

**Scope:** Read-only analysis of `app/components/HeroVideo.jsx` and related layout. No code was changed.

**Project:** mavala-hydrogen-oxygen (Shopify Hydrogen / React Router 7)

---

## 1. The video element

### Exact JSX

There is **no `<source>`** child — one direct MP4 URL on `<video>`:

```jsx
<section className="relative w-full overflow-hidden bg-black h-[85vh] md:h-[calc(100vh-90px)]">
  <video
    src={src}
    className="absolute inset-0 w-full h-full border-0 object-cover object-center pointer-events-none"
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    title="MAVALA Switzerland — Swiss nail care, hand care and eye beauty since 1959"
  />
```

**File:** `app/components/HeroVideo.jsx`

Homepage passes `src` from `app/config/hero-video-urls.js`:

- **Filename:** `6b54e06c246d48ec85fbc8f361fbe0b0.mp4`
- **URL:** `https://cdn.shopify.com/videos/c/o/v/6b54e06c246d48ec85fbc8f361fbe0b0.mp4`

### Intrinsic resolution / aspect ratio

Probed with `ffprobe` on the live CDN asset:

| Property | Value |
|----------|--------|
| Width | **2560 px** |
| Height | **1440 px** |
| Display aspect ratio | **16:9** |

No `width` / `height` HTML attributes on the `<video>` tag.

### All CSS on `<video>` (from Tailwind classes)

| Property | Value | Source |
|----------|--------|--------|
| `position` | `absolute` | `absolute` |
| `top` / `right` / `bottom` / `left` | `0` | `inset-0` |
| `width` | `100%` | `w-full` |
| `height` | `100%` | `h-full` |
| `object-fit` | **`cover`** | `object-cover` |
| `object-position` | **`center`** | `object-center` |
| `transform` | none | — |
| `min-width` / `min-height` | none | — |
| `border` | `0` | `border-0` |
| `pointer-events` | `none` | `pointer-events-none` |

No hero-specific rules in `app.css` / `reset.css` target `video`. The `object-position: center !important` in `mavala-tailwind.css` applies only to `.product-item-gallery img`, not the hero video.

**Not used:** `background-image`, `scale()`, `translate`, `min-width: 120%`, or the old desktop inner wrapper (`163.56vh` scale box) — that was removed in an earlier iteration.

---

## 2. The hero container

### Wrapper JSX + CSS

```jsx
<section className="relative w-full overflow-hidden bg-black h-[85vh] md:h-[calc(100vh-90px)]">
```

| Property | Mobile (`< md`) | Desktop (`≥ md`, 768px+) |
|----------|------------------|---------------------------|
| `position` | `relative` | same |
| `width` | `100%` (`w-full`) | same |
| `height` | **`85vh`** | **`calc(100vh - 90px)`** |
| `overflow` | `hidden` | same |
| `background` | `#000` | same |

Hero sits inside `<main className="pt-[90px]">` (`app/components/PageLayout.jsx`) — **90px top padding only**; no horizontal inset on `main`, so hero width ≈ viewport width.

### Container vs video aspect ratio (numbers)

**Video intrinsic aspect ratio:**

\[
A_v = 16/9 \approx 1.778 \quad \text{(landscape)}
\]

**Container aspect ratio:**

\[
A_c = W_c / H_c
\]

For **`object-fit: cover`**, horizontal cropping happens when the container is **taller/narrower** than 16:9, i.e. when \( A_c < 1.778 \).

### Worked examples

**Mobile ~380px wide, ~844px viewport height (typical phone)**

| | Value |
|---|--------|
| \( W_c \) | 380px |
| \( H_c \) | `85vh` ≈ **717px** |
| \( A_c \) | 380 / 717 ≈ **0.53** |
| \( A_v \) | **1.78** |

Container is ~**3.4× “taller relative to width”** than a 16:9 frame — strong mismatch.

**Desktop 1440×900 viewport**

| | Value |
|---|--------|
| \( W_c \) | 1440px |
| \( H_c \) | `100vh - 90px` = **810px** |
| \( A_c \) | 1440 / 810 = **1.78** |

Matches 16:9 exactly → **minimal horizontal crop** at this size.

**Tablet 768×1024 (md breakpoint, portrait-ish)**

| | Value |
|---|--------|
| \( W_c \) | 768px |
| \( H_c \) | 1024 − 90 = **934px** |
| \( A_c \) | 768 / 934 ≈ **0.82** |

Still well below 1.78 → **heavy side crop** (better than phone, still bad).

---

## 3. Is it `cover`, or something else?

**Mechanism: `object-fit: cover` on a box much taller/narrower than 16:9.**

How it works here:

1. `<video>` is forced to the container box (`absolute inset-0; width/height 100%`).
2. `object-fit: cover` scales the 16:9 video until it **fills the full height** of the tall container.
3. Scaled video width becomes \( H_c \times 16/9 \), which **exceeds** \( W_c \) on mobile/tablet.
4. `overflow: hidden` on the section clips the left/right overflow.
5. `object-position: center` crops **equally** from both sides.

**Ruled out:**

- No `transform: scale()` on the video
- No oversized `min-width` / `min-height`
- No `background-size: cover` (native `<video>`, not a background)
- No extra wrapper scaling the video (old `163.56vh` inner div is gone)

So the “zoom” is **cover-driven upscaling to fill height**, not a separate zoom transform.

---

## 4. Responsive behavior

**Only one responsive split** in `HeroVideo` — on the **section height**:

| Breakpoint | Container height |
|------------|------------------|
| Default (mobile) | `h-[85vh]` |
| `md:` (≥768px) | `h-[calc(100vh-90px)]` |

The **`<video>` classes are identical** at all breakpoints — no media queries on `object-fit`, `object-position`, or video dimensions.

**Why mobile looks worst**

- Same `85vh` height as a percentage of viewport, but **much narrower width** → lowest \( A_c \) → most horizontal crop.
- Desktop at common laptop widths can hit ~16:9 by accident (`calc(100vh-90px)` vs full width), so crop is mild or zero there.
- **`md` does not reduce mobile crop** — it only switches to the viewport-minus-header formula; on narrow/tall viewports both formulas produce a tall, narrow box.

---

## 5. Wordmark position (burned into video)

**Assumption:** Wordmark is horizontally centered in the 2560×1440 frame (typical mavala hero export).

### Horizontal crop math (`object-fit: cover`, centered)

When height limits scaling:

- Rendered video width: \( W_{\text{rendered}} = H_c \times \frac{16}{9} \)
- Horizontal overflow: \( W_{\text{rendered}} - W_c \)
- Crop **per side**: \( \frac{W_{\text{rendered}} - W_c}{2} \)
- Visible fraction of video width: \( \frac{W_c}{W_{\text{rendered}}} \)

**At ~380px mobile (844px vh, 85vh hero):**

| Metric | Value |
|--------|--------|
| \( H_c \) | ≈ 717px |
| \( W_{\text{rendered}} \) | 717 × 16/9 ≈ **1,274px** |
| Total horizontal crop | ≈ **894px** |
| **Crop per side** | ≈ **447px** (~35% of frame width each side) |
| **Visible width** | ≈ **30%** of full video width |

So only the **central ~30%** of the frame is visible. A centered wordmark spanning ~50–70% of frame width would lose the **leading “M”** and **trailing “A”** — consistent with seeing only **“AVAL”** in the middle.

**At 1440×900 desktop:** \( A_c \approx 16/9 \) → ~**100%** of width visible → full wordmark should show (with current asset).

---

## Candidate fixes (not applied — trade-offs only)

### Option A — Re-export / swap video asset (taller framing baked in)

**What:** New MP4 with the same 16:9 canvas but composition shifted/scaled so the wordmark sits in a “safe” central band, or a slightly letterboxed master re-encoded for tall portrait crops.

**Pros:** Keeps **tall hero + full-width DISCOVER bar** unchanged; fixes root cause for all breakpoints. Aligns with planned asset drop.

**Cons:** Requires new media work; must re-upload and update `LANDING_HERO_VIDEO_URL` in `app/config/hero-video-urls.js`.

---

### Option B — Shorten hero on mobile only (aspect-ratio cap)

**What:** e.g. mobile `h-[56.25vw]` or `max-h` tied to width so \( A_c \approx 16/9 \), keep tall hero on desktop.

**Pros:** Pure CSS; immediate fix with **current** video; no letterbox bars if height ≈ `56.25vw`.

**Cons:** **Conflicts with “keep tall hero”** on mobile; returns to shorter band look.

---

### Option C — Adjust `object-position` (e.g. `object-[center_40%]`)

**What:** Nudge focal point vertically/horizontally.

**Pros:** One-class tweak.

**Cons:** **Does not fix symmetric side crop** when the problem is width overflow; shifting X would mis-center the wordmark unless the burn-in is off-center. Limited help for “M and A cut off both sides.”

---

### Option D — Reduce hero height globally (less than 85vh / lower desktop calc)

**What:** Lower `85vh` → e.g. `70vh`, or subtract more from desktop calc.

**Pros:** Reduces \( H_c \), reduces \( W_{\text{rendered}} \), less side crop.

**Cons:** Still a trade-off vs tall mavala-style hero; may not reach full wordmark without making the box ~16:9 (same as B).

---

## Summary

| Question | Answer |
|----------|--------|
| **Cause** | Tall narrow container + **16:9 video** + **`object-fit: cover`** → scale to fill height → **~894px** horizontal overflow on ~380px mobile |
| **Mechanism** | **`cover`**, not `transform` or background |
| **Worst on mobile** | `85vh` + narrow width → \( A_c \approx 0.53 \) vs video \( 1.78 \) |
| **Best long-term fix with tall layout** | **Option A — new video asset** with framing safe for tall portrait crops |
| **Best CSS-only fix with current video** | **Option B/D — shorter container** (conflicts with tall hero goal) |

---

## Repo state note

Current `HeroVideo.jsx` has **tall hero** (`85vh` / `calc(100vh-90px)`) but the DISCOVER overlay in the file on disk may still use the **older floating button** (`bottom-4`, `rounded-md`, `max-w-[…]`), not the flush full-width bar from a later plan. That does not affect crop analysis.

---

## Key files

| File | Role |
|------|------|
| `app/components/HeroVideo.jsx` | Hero section + video + DISCOVER overlay |
| `app/config/hero-video-urls.js` | `LANDING_HERO_VIDEO_URL` CDN path |
| `app/routes/_index.jsx` | Homepage passes overlay props |
| `app/components/PageLayout.jsx` | `main` with `pt-[90px]` below fixed header |

---

## ffprobe command used

```bash
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,display_aspect_ratio,ratio -of default=noprint_wrappers=1 "https://cdn.shopify.com/videos/c/o/v/6b54e06c246d48ec85fbc8f361fbe0b0.mp4"
```

Output:

```
width=2560
height=1440
display_aspect_ratio=16:9
```
