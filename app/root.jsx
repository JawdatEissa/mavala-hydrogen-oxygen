import {Analytics, getShopAnalytics, useNonce} from '@shopify/hydrogen';
import {
  Outlet,
  useRouteError,
  isRouteErrorResponse,
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
} from 'react-router';
import {CUSTOMER_DETAILS_QUERY} from '~/graphql/customer-account/CustomerDetailsQuery';
import {HEADER_QUERY} from '~/lib/fragments';
import {
  PROD_ORIGIN,
  SITE,
  originFor,
  canonicalFor,
  buildMeta,
  rootGraphJsonLd,
} from '~/lib/seo';
import resetStyles from '~/styles/reset.css?url';
import mavalaTailwind from '~/styles/mavala-tailwind.css?url';
import appStyles from '~/styles/app.css?url';
import {PageLayout} from './components/PageLayout';
import {ChatWidget} from './components/chat';
import {ShopifyPageView} from './components/ShopifyPageView';

/**
 * This is important to avoid re-fetching root queries on sub-navigations
 * @type {ShouldRevalidateFunction}
 */
export const shouldRevalidate = ({formMethod, currentUrl, nextUrl}) => {
  // revalidate when a mutation is performed e.g add to cart, login...
  if (formMethod && formMethod !== 'GET') return true;

  // revalidate when manually revalidating via useRevalidator
  if (currentUrl.toString() === nextUrl.toString()) return true;

  // Defaulting to no revalidation for root loader data to improve performance.
  // When using this feature, you risk your UI getting out of sync with your server.
  // Use with caution. If you are uncomfortable with this optimization, update the
  // line below to `return defaultShouldRevalidate` instead.
  // For more details see: https://remix.run/docs/en/main/route/should-revalidate
  return false;
};

/**
 * Root meta: site-wide defaults (title template, description, OG, Twitter,
 * theme-color) plus the @graph JSON-LD containing Organization, Brand, and
 * WebSite nodes. Route-level meta arrays merge on top of these.
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  const origin = data?.seoOrigin || PROD_ORIGIN;

  return [
    ...buildMeta({
      title: SITE.homeTitleFull,
      description: SITE.defaultDescription,
      url: origin,
    }),
    {name: 'theme-color', content: '#ae1932'},
    {'script:ld+json': rootGraphJsonLd()},
  ];
};

/**
 * The main and reset stylesheets are added in the Layout component
 * to prevent a bug in development HMR updates.
 *
 * This avoids the "failed to execute 'insertBefore' on 'Node'" error
 * that occurs after editing and navigating to another page.
 *
 * It's a temporary fix until the issue is resolved.
 * https://github.com/remix-run/remix/issues/9242
 */
export function links() {
  return [
    {
      rel: 'icon',
      href: '/brand/mavala-m-favicon-512.png',
      type: 'image/png',
    },
    {
      rel: 'apple-touch-icon',
      href: '/brand/mavala-m-favicon-512.png',
    },
    {
      rel: 'preconnect',
      href: 'https://cdn.shopify.com',
    },
    {
      rel: 'preconnect',
      href: 'https://shop.app',
    },
    {rel: 'preconnect', href: 'https://fonts.googleapis.com'},
    {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossOrigin: 'anonymous',
    },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Archivo:wght@100;200;300;400;500;600;700&family=Inter:wght@400;500;600&family=Raleway:wght@400;500;600;700&family=Tenor+Sans&family=Marcellus&display=swap',
    },
  ];
}

/**
 * @param {Route.LoaderArgs} args
 */
export async function loader(args) {
  // Start fetching non-critical data without blocking time to first byte
  const deferredData = loadDeferredData(args);

  // Await the critical data required to render initial state of the page
  const criticalData = await loadCriticalData(args);

  const {storefront, env} = args.context;
  const analyticsCookieDomain = getAnalyticsCookieDomain(args.request);

  const seoOrigin = originFor(args.request);

  return {
    ...deferredData,
    ...criticalData,
    seoOrigin,
    publicStoreDomain: env.PUBLIC_STORE_DOMAIN,
    shop: getShopAnalytics({
      storefront,
      publicStorefrontId: env.PUBLIC_STOREFRONT_ID,
    }),
    consent: {
      checkoutDomain:
        env.PUBLIC_CHECKOUT_DOMAIN ||
        env.PUBLIC_STORE_DOMAIN ||
        'checkout.shopify.com',
      storefrontAccessToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      withPrivacyBanner: true,
      country: args.context.storefront.i18n.country,
      language: args.context.storefront.i18n.language,
    },
    analyticsCookieDomain,
  };
}

/**
 * Scope Shopify analytics cookies to the production Canada storefront domain.
 * Localhost and Oxygen preview hosts should let Hydrogen choose the default scope.
 * @param {Request} request
 */
function getAnalyticsCookieDomain(request) {
  const host = new URL(request.url).hostname.toLowerCase();
  if (host === 'mavala.ca' || host.endsWith('.mavala.ca')) {
    return '.mavala.ca';
  }
  return undefined;
}

/**
 * Load data necessary for rendering content above the fold. This is the critical data
 * needed to render the page. If it's unavailable, the whole page should 400 or 500 error.
 * @param {Route.LoaderArgs}
 */
async function loadCriticalData({context}) {
  const {storefront, cart, customerAccount, env} = context;

  const [header, cartData, loggedIn] = await Promise.all([
    storefront.query(HEADER_QUERY, {
      cache: storefront.CacheLong(),
      variables: {
        headerMenuHandle: 'main-menu',
      },
    }),
    cart.get(),
    customerAccount.isLoggedIn(),
  ]);

  let customerFirstName = null;
  let customerEmail = null;
  if (loggedIn) {
    try {
      const {data} = await customerAccount.query(CUSTOMER_DETAILS_QUERY, {
        variables: {language: customerAccount.i18n.language},
      });
      customerFirstName = data?.customer?.firstName ?? null;
    } catch (e) {
      console.error('Root customer query', e);
    }
  }

  const storeDomain = (env.PUBLIC_STORE_DOMAIN || '')
    .replace(/^https?:\/\//, '')
    .trim();

  return {
    header,
    cartItemCount: cartData?.totalQuantity ?? 0,
    isLoggedIn: loggedIn,
    customerFirstName,
    customerEmail,
    customerAccountUrl: storeDomain
      ? `https://${storeDomain}/account`
      : null,
  };
}

/**
 * Load data for rendering content below the fold. This data is deferred and will be
 * fetched after the initial page load. If it's unavailable, the page should still 200.
 * Make sure to not throw any errors here, as it will cause the page to 500.
 * @param {Route.LoaderArgs}
 */
function loadDeferredData({context}) {
  const {cart} = context;
  return {
    cart: cart.get(),
  };
}

/**
 * @param {{children?: React.ReactNode}}
 */
export function Layout({children}) {
  const nonce = useNonce();

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="stylesheet" href={resetStyles} />
        <link rel="stylesheet" href={mavalaTailwind} />
        <link rel="stylesheet" href={appStyles} />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App() {
  /** @type {RootLoader} */
  const data = useRouteLoaderData('root');

  if (!data) {
    return <Outlet />;
  }

  return (
    <Analytics.Provider
      cart={data.cart}
      shop={data.shop}
      consent={data.consent}
      cookieDomain={data.analyticsCookieDomain}
    >
      <ShopifyPageView />
      <PageLayout header={data.header}>
        <Outlet />
      </PageLayout>
      <ChatWidget isLoggedIn={data.isLoggedIn} />
    </Analytics.Provider>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  let errorMessage = 'Unknown error';
  let errorStatus = 500;

  if (isRouteErrorResponse(error)) {
    errorMessage = error?.data?.message ?? error.data;
    errorStatus = error.status;
  } else if (error instanceof Error) {
    errorMessage = error.message;
  }

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-16 text-center font-['Archivo'] bg-white">
      <p className="text-sm uppercase tracking-[0.2em] text-[#ae1932] mb-2">
        Mavala
      </p>
      <h1 className="text-4xl md:text-5xl font-light text-[#272724] mb-2">
        {errorStatus}
      </h1>
      <p className="text-gray-600 max-w-md leading-relaxed">{errorMessage}</p>
      <a
        href="/"
        className="mt-10 inline-block px-8 py-3 border-solid border-2 border-[#ae1932] text-[#ae1932] text-xs uppercase tracking-widest hover:bg-[#ae1932] hover:text-white transition-colors"
      >
        Back to home
      </a>
    </div>
  );
}

/** @typedef {LoaderReturnData} RootLoader */

/** @typedef {import('react-router').ShouldRevalidateFunction} ShouldRevalidateFunction */
/** @typedef {import('./+types/root').Route} Route */
/** @typedef {import('@shopify/remix-oxygen').SerializeFrom<typeof loader>} LoaderReturnData */
