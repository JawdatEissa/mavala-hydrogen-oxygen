import {useAnalytics, AnalyticsEvent} from '@shopify/hydrogen';
import {useEffect} from 'react';

function pushGtag(...args) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag(...args);
}

/**
 * Subscribes to Hydrogen's analytics events and forwards them to GA4
 * (G-3NG1XVZG4H) and Google Ads (AW-18178096420) via the already-loaded gtag.
 *
 * Outbound-click conversions use trackOutboundClickConversion() / TrackedOutboundLink.
 *
 * NOTE: Purchase conversion (Google Shopping App Purchase) fires on Shopify's
 * hosted checkout thank-you page — see docs/GOOGLE-ADS-CONVERSION-TRACKING.md.
 */
export function GtagAnalytics() {
  const {subscribe} = useAnalytics();

  useEffect(() => {
    const unsubs = [
      subscribe(AnalyticsEvent.PRODUCT_VIEWED, ({products}) => {
        if (!products?.length) return;
        const [p] = products;
        pushGtag('event', 'view_item', {
          currency: p.price?.currencyCode ?? 'CAD',
          value: parseFloat(p.price?.amount ?? 0),
          items: products.map(mapProduct),
        });
      }),

      subscribe(AnalyticsEvent.PRODUCT_ADD_TO_CART, ({currentLine}) => {
        if (!currentLine) return;
        const item = mapCartLine(currentLine);
        pushGtag('event', 'add_to_cart', {
          currency: currentLine.cost?.totalAmount?.currencyCode ?? 'CAD',
          value: parseFloat(currentLine.cost?.totalAmount?.amount ?? 0),
          items: [item],
        });
      }),

      subscribe(AnalyticsEvent.CART_VIEWED, ({cart}) => {
        if (!cart?.lines?.nodes?.length) return;
        pushGtag('event', 'view_cart', {
          currency: cart.cost?.totalAmount?.currencyCode ?? 'CAD',
          value: parseFloat(cart.cost?.totalAmount?.amount ?? 0),
          items: cart.lines.nodes.map(mapCartLine),
        });
      }),

      subscribe(AnalyticsEvent.COLLECTION_VIEWED, ({collection}) => {
        if (!collection) return;
        pushGtag('event', 'view_item_list', {
          item_list_id: collection.id,
          item_list_name: collection.title,
        });
      }),

      subscribe(AnalyticsEvent.SEARCH_VIEWED, ({searchTerm}) => {
        if (!searchTerm) return;
        pushGtag('event', 'search', {search_term: searchTerm});
      }),
    ];

    return () => unsubs.forEach((fn) => fn?.());
  }, [subscribe]);

  return null;
}

function mapProduct(p) {
  return {
    item_id: p.id ?? p.handle,
    item_name: p.title,
    item_brand: 'Mavala',
    price: parseFloat(p.price?.amount ?? 0),
    currency: p.price?.currencyCode ?? 'CAD',
  };
}

function mapCartLine(line) {
  return {
    item_id: line.merchandise?.product?.handle ?? line.merchandise?.id,
    item_name: line.merchandise?.product?.title ?? '',
    item_variant: line.merchandise?.title ?? '',
    item_brand: 'Mavala',
    price: parseFloat(line.cost?.amountPerQuantity?.amount ?? 0),
    currency: line.cost?.amountPerQuantity?.currencyCode ?? 'CAD',
    quantity: line.quantity ?? 1,
  };
}
