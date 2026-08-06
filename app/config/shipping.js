/**
 * Canadian shipping policy — keep in sync with Shopify Admin shipping rates.
 */
export const SHIPPING = {
  flatRate: 4.99,
  freeThreshold: 74.99,
};

const fmtCad = (amount) => amount.toFixed(2);

export const SHIPPING_FLAT_RATE = `$${fmtCad(SHIPPING.flatRate)}`;
export const SHIPPING_FREE_THRESHOLD = `$${fmtCad(SHIPPING.freeThreshold)}`;

/** Full sentence, e.g. "Free shipping on orders $74.99 and above" */
export const SHIPPING_FREE_LABEL_EN = `Free shipping on orders ${SHIPPING_FREE_THRESHOLD} and above`;

/** Shorter variant for meta descriptions */
export const SHIPPING_FREE_SHORT_EN = `Free shipping over ${SHIPPING_FREE_THRESHOLD}`;

/** Footer badge — English second line */
export const SHIPPING_FREE_BADGE_EN = `over ${SHIPPING_FREE_THRESHOLD}`;

/** Footer badge — French second line */
export const SHIPPING_FREE_BADGE_FR = `dès ${fmtCad(SHIPPING.freeThreshold).replace('.', ',')}\u00a0$`;

/** French free-shipping phrase for meta copy */
export const SHIPPING_FREE_LABEL_FR = `Livraison gratuite dès ${fmtCad(SHIPPING.freeThreshold).replace('.', ',')} $`;

/* ------------------------------------------------------------------ *
 * Gift with purchase — keep in sync with the Shopify Admin promotion. *
 * ------------------------------------------------------------------ */

/** Cart subtotal that unlocks the free gift. */
export const GIFT_THRESHOLD_AMOUNT = 49.99;

export const GIFT_THRESHOLD = `$${fmtCad(GIFT_THRESHOLD_AMOUNT)}`;
const giftThresholdFr = fmtCad(GIFT_THRESHOLD_AMOUNT).replace('.', ',');

/** Announcement bar — English */
export const GIFT_LABEL_EN = `Free gift on orders ${GIFT_THRESHOLD}+`;

/** Announcement bar — French */
export const GIFT_LABEL_FR = `Cadeau offert dès ${giftThresholdFr} $`;

/** Footer badge — English second line */
export const GIFT_BADGE_EN = `over ${GIFT_THRESHOLD}`;

/** Footer badge — French second line */
export const GIFT_BADGE_FR = `dès ${giftThresholdFr} $`;
