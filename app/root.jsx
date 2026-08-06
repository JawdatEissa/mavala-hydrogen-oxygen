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
  useLocation,
  data,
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
  frUrlFor,
} from '~/lib/seo';
import resetStyles from '~/styles/reset.css?url';
import mavalaTailwind from '~/styles/mavala-tailwind.css?url';
import appStyles from '~/styles/app.css?url';
import {PageLayout} from './components/PageLayout';
import {ChatWidget} from './components/chat';
import {ShopifyPageView} from './components/ShopifyPageView';
import {GtagAnalytics} from './components/GtagAnalytics';
import {LanguageBanner} from './components/LanguageBanner';
import {ensureWelcome10Discount} from '~/lib/welcome10.server';
import {
  GTM_CONTAINER_ID,
  GOOGLE_TAG_ID,
  GOOGLE_ANALYTICS_ID,
  GOOGLE_ADS_ID,
} from '~/lib/googleAds';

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

  const frUrl = `${origin}${frUrlFor('/')}`;
  return [
    ...buildMeta({
      title: SITE.homeTitleFull,
      description: SITE.defaultDescription,
      url: origin,
      enUrl: origin,
      frUrl,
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
    // Google SERP favicons: square, multiple of 48px, opaque background.
    {
      rel: 'icon',
      href: '/brand/mavala-m-favicon-96.png',
      type: 'image/png',
      sizes: '96x96',
    },
    {
      rel: 'icon',
      href: '/favicon.ico',
      type: 'image/x-icon',
      sizes: '16x16 32x32 48x48',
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
  // Await critical data first so WELCOME10 can attach before deferred cart read.
  const criticalData = await loadCriticalData(args);
  const deferredData = loadDeferredData(args);

  const {storefront, env} = args.context;
  const analyticsCookieDomain = getAnalyticsCookieDomain(args.request);

  const seoOrigin = originFor(args.request);

  // Detect browser language preference for the soft French banner.
  // Only expose the first language tag (e.g. "fr") — not the full header value.
  const rawAccept = args.request.headers.get('accept-language') || '';
  const primaryLang = rawAccept.split(',')[0].split('-')[0].trim().toLowerCase();
  // Read the persisted language cookie so the banner doesn't re-fire once dismissed.
  const cookieHeader = args.request.headers.get('cookie') || '';
  const langCookieMatch = cookieHeader.match(/(?:^|;\s*)mavala_lang=(\w+)/);
  const persistedLang = langCookieMatch ? langCookieMatch[1] : null;

  // Detect bots: don't set the banner for search-engine crawlers.
  const ua = args.request.headers.get('user-agent') || '';
  const isBot =
    /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|semrushbot|ahrefsbot|mj12bot|petalbot/i.test(
      ua,
    );

  const responseHeaders = new Headers();
  if (criticalData.cartHeaders) {
    criticalData.cartHeaders.forEach((value, key) => {
      responseHeaders.append(key, value);
    });
  }

  const {cartHeaders, ...criticalPayload} = criticalData;

  return data(
    {
      ...deferredData,
      ...criticalPayload,
      seoOrigin,
      primaryLang,
      persistedLang,
      isBot,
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
    },
    {headers: responseHeaders},
  );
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
async function loadCriticalData({context, request}) {
  const {storefront, cart, customerAccount, env} = context;

  const [header, initialCart, loggedIn] = await Promise.all([
    storefront.query(HEADER_QUERY, {
      cache: storefront.CacheLong(),
      variables: {
        headerMenuHandle: 'main-menu',
      },
    }),
    cart.get(),
    customerAccount.isLoggedIn(),
  ]);

  const {cart: cartData, headers: cartHeaders} = await ensureWelcome10Discount(
    cart,
    initialCart,
    request,
  );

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
    cartHeaders,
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
  const {pathname} = useLocation();
  const isFr = pathname === '/fr-ca' || pathname.startsWith('/fr-ca/');

  return (
    <html lang={isFr ? 'fr-CA' : 'en-CA'}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        {/* Google Tag Manager — as high in <head> as possible */}
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_CONTAINER_ID}');`,
          }}
        />
        {/* Google tags — gtag for Hydrogen analytics + Ads/GA4 */}
        <script
          async
          nonce={nonce}
          src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_TAG_ID}`}
        />
        <script
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GOOGLE_TAG_ID}');gtag('config','${GOOGLE_ANALYTICS_ID}');gtag('config','${GOOGLE_ADS_ID}');`,
          }}
        />
        <link rel="stylesheet" href={resetStyles} />
        <link rel="stylesheet" href={mavalaTailwind} />
        <link rel="stylesheet" href={appStyles} />
        <Meta />
        <Links />
      </head>
      <body>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
            height="0"
            width="0"
            style={{display: 'none', visibility: 'hidden'}}
            title="Google Tag Manager"
          />
        </noscript>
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
      <GtagAnalytics />
      <PageLayout header={data.header}>
        <Outlet />
      </PageLayout>
      <ChatWidget isLoggedIn={data.isLoggedIn} />
      <LanguageBanner
        primaryLang={data.primaryLang ?? ''}
        persistedLang={data.persistedLang ?? null}
        isBot={data.isBot ?? false}
      />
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
