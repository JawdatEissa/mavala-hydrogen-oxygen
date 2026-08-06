/** Google Tag Manager web container. */
export const GTM_CONTAINER_ID = 'GTM-TNC2W286';

/** Google Tag container (Vanir Merchants / Google Ads). */
export const GOOGLE_TAG_ID = 'GT-PZMLVMDT';

/** GA4 measurement ID — storefront events in GtagAnalytics.jsx. */
export const GOOGLE_ANALYTICS_ID = 'G-3NG1XVZG4H';

/** Google Ads account conversion ID (shared with gtag in root.jsx). */
export const GOOGLE_ADS_ID = 'AW-18178096420';

/**
 * Purchase conversion — "Purchase - Code", the action live in Google Ads.
 * Matches the deployed Shopify Customer Events pixel (verified Jul 2026).
 * Legacy label from older docs (do not use): WeodCI6Bp7UcEKT6_ttD
 */
export const GOOGLE_ADS_PURCHASE_SEND_TO =
  `${GOOGLE_ADS_ID}/Ih21CMmamMAcEKT6_ttD`;

/** Alternate label from Vanir / Google Shopping App Purchase email. */
export const GOOGLE_ADS_SHOPPING_APP_PURCHASE_SEND_TO =
  `${GOOGLE_ADS_ID}/Z1p7CPvuu70cEKT6_ttD`;

/** Outbound click conversion action from Google Ads. */
export const GOOGLE_ADS_OUTBOUND_CLICK_SEND_TO =
  `${GOOGLE_ADS_ID}/TrS9CKul-rYcEKT6_ttD`;

/**
 * Fires the Google Ads "Google Shopping App Purchase" conversion with
 * transaction-specific value, currency, and order id.
 *
 * Purchase tracking runs on Shopify checkout (Customer Events pixel), not Hydrogen.
 * See scripts/shopify-custom-pixel-google-ads-purchase.js.
 *
 * @param {{
 *   value: number | string;
 *   currency: string;
 *   transactionId: string | number;
 *   newCustomer?: boolean;
 * }} params
 */
export function trackGoogleAdsPurchaseConversion({
  value,
  currency,
  transactionId,
  newCustomer,
}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (transactionId == null || transactionId === '') return;

  /** @type {Record<string, unknown>} */
  const payload = {
    send_to: GOOGLE_ADS_PURCHASE_SEND_TO,
    value: parseFloat(String(value ?? 0)),
    currency: currency || 'CAD',
    transaction_id: String(transactionId),
  };

  if (typeof newCustomer === 'boolean') {
    payload.new_customer = newCustomer;
  }

  window.gtag('event', 'conversion', payload);
}

/**
 * Fires the Google Ads "Outbound click" conversion, then runs onComplete.
 * Mirrors Google's gtag_report_conversion event_callback pattern.
 *
 * @param {() => void} [onComplete] navigation or window.open after the hit is sent
 */
export function trackOutboundClickConversion(onComplete) {
  if (typeof window === 'undefined') return;

  const done = typeof onComplete === 'function' ? onComplete : () => {};

  if (typeof window.gtag !== 'function') {
    done();
    return;
  }

  window.gtag('event', 'conversion', {
    send_to: GOOGLE_ADS_OUTBOUND_CLICK_SEND_TO,
    value: 1.0,
    currency: 'CAD',
    event_callback: done,
  });
}
