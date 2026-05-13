import {AnalyticsEvent, useAnalytics} from '@shopify/hydrogen';
import {useEffect, useRef} from 'react';
import {useLocation} from 'react-router';

/**
 * Publishes Shopify's native page_viewed event on every route navigation.
 * Hydrogen exposes route-specific view components, but not a public PageView component.
 */
export function ShopifyPageView() {
  const location = useLocation();
  const {
    publish,
    cart,
    prevCart,
    shop,
    customData: analyticsCustomData,
  } = useAnalytics();
  const url = location.pathname + location.search;
  const payloadRef = useRef({
    cart,
    prevCart,
    shop,
    customData: analyticsCustomData,
  });

  payloadRef.current = {
    cart,
    prevCart,
    shop,
    customData: analyticsCustomData,
  };

  useEffect(() => {
    if (!shop?.shopId) return;

    const timeout = window.setTimeout(() => {
      publish(AnalyticsEvent.PAGE_VIEWED, {
        ...payloadRef.current,
        url: window.location.href,
      });
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [publish, shop?.shopId, url]);

  return null;
}
