# Quick Start Guide - Mavala Shop

> **2026 update:** The legacy URL `/collections/all` **301-redirects** to `/#shop-by-category` (homepage "Shop by category"). Use category routes (e.g. `/nail-care`) or the homepage tiles to browse products.

## 🎯 How to Access the Shop

### Method 1: Homepage categories (recommended)
1. Open `http://localhost:5173` (or `http://localhost:5173/#shop-by-category`)
2. Scroll to **SHOP BY CATEGORY** and pick a category tile.

### Method 2: SHOP dropdown (header)
1. Hover **SHOP** in the header and choose a category link (each goes to its own route, not `/collections/all`).

### Method 3: Legacy `/collections/all` URL
- Visiting `http://localhost:5173/collections/all` **redirects** to `http://localhost:5173/#shop-by-category` (301).

---

## 📍 What You Should See on Shop Page

```
┌─────────────────────────────────────────┐
│  [Banner Image - MAVALA_GROUP.jpg]     │
│  (Large photo of 5 people)              │
└─────────────────────────────────────────┘
┌─────────────────────────────────────────┐
│  [Category Navigation Bar]              │
│  Filter | All | Complexion | Cuticle... │
└─────────────────────────────────────────┘
┌─────────────────────────────────────────┐
│  201 products                           │
└─────────────────────────────────────────┘
┌─────────────────────────────────────────┐
│  [Product Grid - 5 columns]             │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐ ┌───┐        │
│  │IMG│ │IMG│ │IMG│ │IMG│ │IMG│        │
│  │Name│ │Name│ │Name│ │Name│ │Name│   │
│  │$XX│ │$XX│ │$XX│ │$XX│ │$XX│        │
│  └───┘ └───┘ └───┘ └───┘ └───┘        │
│  ... (201 products total)              │
└─────────────────────────────────────────┘
```

---

## 🔧 Current SHOP Button Implementation

**File**: `app/components/Header.tsx`
**Lines**: ~85-95

**Code**:
```tsx
<button
  type="button"
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Navigating to /collections/all');
    navigate('/collections/all', { replace: false });
  }}
  className={navLinkClasses}
>
  SHOP
</button>
```

**What it does**:
- Prevents default link behavior
- Stops event propagation
- Logs to console
- Navigates to `/collections/all`

---

## 🐛 If SHOP Button Doesn't Work

### Check These:

1. **Browser Console**:
   - Open DevTools (F12)
   - Look for "Navigating to /collections/all" message
   - Check for any JavaScript errors

2. **Route File**:
   - Verify `app/routes/collections.$handle.tsx` exists
   - Check if file has `export default function CollectionPage()`

3. **Navigation Import**:
   - Verify `useNavigate` is imported from `@remix-run/react`
   - Check line 1 of `Header.tsx`

4. **Server Logs**:
   - Check terminal where `npm run dev` is running
   - Look for "Collections loader" messages
   - Check for any errors loading products

---

## 📂 Key Files to Check

| File | Purpose | Critical Lines |
|------|---------|----------------|
| `app/components/Header.tsx` | SHOP button | ~85-95 |
| `app/routes/collections.$handle.tsx` | Shop page route | Entire file |
| `app/lib/scraped-products.ts` | Loads product data | `loadScrapedProducts()` |
| `scraped_data/all_products.json` | Product data source | JSON file |

---

## ✅ Testing Checklist

- [ ] Click SHOP button → URL changes to `/collections/all`
- [ ] Shop page loads with banner image
- [ ] Category navigation bar appears
- [ ] Products display in grid (should see 201 products)
- [ ] Product cards show image, name, and price
- [ ] Clicking category filters products
- [ ] Clicking product card navigates to product page

---

## 🚀 Quick Fixes

### If SHOP button goes to homepage:
```tsx
// In Header.tsx, ensure onClick has:
navigate('/collections/all', { replace: false });
```

### If products don't load:
```tsx
// Check scraped-products.ts path resolution
// Verify scraped_data/all_products.json exists
// Check server console for errors
```

### If route doesn't match:
```bash
# Verify file exists:
ls app/routes/collections.$handle.tsx

# Restart dev server:
npm run dev
```

---

**For full documentation, see**: `SHOP_WEBSITE_DOCUMENTATION.md`










