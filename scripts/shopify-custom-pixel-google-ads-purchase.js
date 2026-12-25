// Shopify Custom Pixel — "Google Ads Purchase Conversion" + Enhanced Conversions
// Customer Privacy: set permission to "Required" if you run a consent banner.
//
// Paste: Shopify Admin → Settings → Customer events → Custom pixel
//
// Uses the same Google Tag (GT-PZMLVMDT) as the Hydrogen storefront in root.jsx.
// Conversion label: Ih21CMmamMAcEKT6_ttD — "Purchase - Code", the action live in
//   Google Ads (verified against the deployed Admin pixel, Jul 2026).
// Do NOT swap labels: changing it moves conversions to a different action.
// Legacy labels seen in older docs: WeodCI6Bp7UcEKT6_ttD, Z1p7CPvuu70cEKT6_ttD (Vanir).
//
// Enhanced Conversions (Google Tag method, manual user_data snippet):
// - user_data is set BEFORE the conversion event fires (required).
// - Unhashed values are sent; Google normalizes + SHA256-hashes them.
// - Fields with no value are omitted entirely (never sent blank).
// - Google requires at least ONE of: email, OR full address
//   (first_name + last_name + postal_code + country). Phone only counts
//   alongside one of those. buildUserData() enforces this.

const GOOGLE_TAG_ID = 'GT-PZMLVMDT';
const AW_ID = 'AW-18178096420';
const LABEL = 'Ih21CMmamMAcEKT6_ttD'; // "Purchase - Code" (live action)

const s = document.createElement('script');
s.async = true;
s.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`;
document.head.appendChild(s);

window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}
gtag('js', new Date());

gtag('config', GOOGLE_TAG_ID);
gtag('config', AW_ID, {
  // Required in the Shopify pixel sandbox — avoids joinAdInterestGroup errors
  allow_interest_groups: false,
  // Belt-and-braces: force user_data collection even if the server-side
  // tag config isn't picked up inside the sandboxed iframe.
  allow_enhanced_conversions: true,
});

/* ---------------- Enhanced Conversions helpers ---------------- */

/** Trimmed non-empty string, else undefined. */
function clean(v) {
  if (typeof v !== 'string') return undefined;
  const t = v.trim();
  return t === '' ? undefined : t;
}

function normalizeEmail(email) {
  const e = clean(email);
  return e ? e.toLowerCase() : undefined;
}

/**
 * Best-effort E.164 (+ prefix, 11–15 digits, no spaces/dashes).
 * Invalid/ambiguous numbers are omitted rather than sent malformed.
 */
function normalizePhone(phone, countryCode) {
  const p = clean(phone);
  if (!p) return undefined;
  const hadPlus = p.charAt(0) === '+';
  const digits = p.replace(/\D/g, '');
  if (!digits) return undefined;
  if (hadPlus && digits.length >= 10 && digits.length <= 14) return `+${digits}`;
  // 10-digit national number in Canada/US → prepend +1
  if (digits.length === 10 && (countryCode === 'CA' || countryCode === 'US')) {
    return `+1${digits}`;
  }
  if (digits.length === 11 && digits.charAt(0) === '1') return `+${digits}`;
  if (digits.length >= 11 && digits.length <= 15) return `+${digits}`;
  return undefined;
}

/** Copy of obj without undefined values; undefined if nothing remains. */
function compact(obj) {
  const out = {};
  for (const k in obj) {
    if (obj[k] !== undefined) out[k] = obj[k];
  }
  return Object.keys(out).length ? out : undefined;
}

/**
 * Builds the gtag user_data payload from the checkout, or undefined when
 * Google's minimum match-key requirement can't be met.
 */
function buildUserData(checkout) {
  const addr = checkout.billingAddress || checkout.shippingAddress || {};

  const email = normalizeEmail(checkout.email);
  const phone = normalizePhone(checkout.phone || addr.phone, addr.countryCode);

  const address = compact({
    first_name: clean(addr.firstName),
    last_name: clean(addr.lastName),
    street: clean(addr.address1),
    city: clean(addr.city),
    region: clean(addr.provinceCode || addr.province),
    postal_code: clean(addr.zip),
    country: clean(addr.countryCode), // ISO 3166-1 alpha-2, e.g. 'CA'
  });

  // Address only counts as a match key when name + postal + country exist.
  const addressComplete = !!(
    address &&
    address.first_name &&
    address.last_name &&
    address.postal_code &&
    address.country
  );

  if (!email && !addressComplete) return undefined;

  return compact({
    email,
    phone_number: phone,
    address: addressComplete ? address : undefined,
  });
}

/* ---------------- Purchase conversion ---------------- */

analytics.subscribe('checkout_completed', (event) => {
  const checkout = event.data.checkout || {};
  const order = checkout.order || {};

  // Enhanced Conversions — MUST run before the conversion event below.
  const userData = buildUserData(checkout);
  if (userData) {
    gtag('set', 'user_data', userData);
  }

  /** @type {Record<string, unknown>} */
  const conversion = {
    send_to: `${AW_ID}/${LABEL}`,
    value: Number(checkout.totalPrice?.amount) || 0,
    currency: checkout.currencyCode,
    transaction_id: order.id || checkout.token,
  };

  const isFirstOrder = order.customer?.isFirstOrder;
  if (typeof isFirstOrder === 'boolean') {
    conversion.new_customer = isFirstOrder;
  }

  gtag('event', 'conversion', conversion);
});
