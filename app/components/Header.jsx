import {Form, Link, useNavigate, useRouteLoaderData} from 'react-router';
import {useCallback, useEffect, useRef, useState} from 'react';
import {AnnouncementBar} from '~/components/AnnouncementBar';
import {LanguageToggle} from '~/components/LanguageToggle';
import {categories} from '~/lib/nav-categories';
import {useLocale, useLocalePath} from '~/lib/useLocale';

const LOGO_URL = '/brand/mavala-switzerland-logotype.webp';

/**
 * @param {{width?: number}} props
 */
function MavalaLogo({width = 240}) {
  const lang = useLocale();
  const homeTo = lang === 'fr' ? '/fr-ca' : '/';

  return (
    <div
      id="logoWrapper"
      className="title-logo-wrapper"
      style={{
        display: 'block',
        textAlign: 'center',
        width: '100%',
        maxWidth: `${width}px`,
        marginInline: 'auto',
        height: 'auto',
        lineHeight: 1,
      }}
    >
      <div
        id="logoImage"
        className="logo-image"
        style={{
          margin: 0,
          fontSize: 0,
          maxWidth: '100%',
        }}
      >
        <Link to={homeTo} prefetch="intent">
          <img
            src={LOGO_URL}
            alt="Mavala Canada — Official Canadian Store for MAVALA Switzerland"
            style={{
              width: '100%',
              height: 'auto',
              maxWidth: '100%',
              border: 0,
              display: 'block',
            }}
          />
        </Link>
      </div>
    </div>
  );
}

const navLinkClasses =
  "block font-['Archivo'] text-[14px] font-normal leading-[14px] uppercase tracking-[0.92px] text-[rgba(167,24,48,0.996)] px-[14px] py-[10.5px] lg:py-2 text-center whitespace-nowrap transition-colors duration-100 ease-in-out";

/** Desktop flyout: clip hover rows so bg never extends past the 220px panel */
const navDropdownPanelClasses =
  'w-full max-w-[220px] overflow-hidden bg-white shadow-xl py-4 flex flex-col border border-gray-100';

const navDropdownLinkClasses =
  'block w-full min-w-0 max-w-full shrink-0 box-border font-sans text-[12px] font-semibold text-black no-underline hover:no-underline hover:text-red-700 hover:bg-gray-50 transition-colors py-3 px-6 uppercase tracking-[0.1em] text-left';

/**
 * @param {{className?: string}} props
 */
function BagIcon({className}) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
      />
    </svg>
  );
}

/**
 * Remix-style global header; reads cart + customer from root loader.
 */
export function Header() {
  const rootData = useRouteLoaderData('root');
  const cartItemCount = rootData?.cartItemCount ?? 0;
  const isLoggedIn = rootData?.isLoggedIn ?? false;
  const customerFirstName = rootData?.customerFirstName?.trim() || null;
  const customerEmail = rootData?.customerEmail?.trim() || null;

  const displayName =
    customerFirstName ||
    (customerEmail ? customerEmail.split('@')[0] : null) ||
    'Account';

  const lang = useLocale();
  const lp = useLocalePath();
  const navigate = useNavigate();
  const catName = (cat) => (lang === 'fr' ? cat.name_fr : cat.name);
  const mobileSearchBridgeRef = useRef(null);

  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  /** Closes the overlay; must update React state (not only `history`) so `Link` navigations dismiss the menu. */
  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsHidden(false);
    if (typeof window !== 'undefined' && window.history.state?.mobileMenuOpen) {
      window.history.replaceState(
        {...window.history.state, mobileMenuOpen: false},
        '',
      );
    }
  }, []);

  /** Mobile: open keyboard in the same tap gesture, then client-nav to /search. */
  const openMobileSearch = useCallback(
    (e) => {
      e.preventDefault();
      closeMobileMenu();
      mobileSearchBridgeRef.current?.focus();
      navigate(lp('/search'), {state: {focusSearch: true}});
    },
    [closeMobileMenu, lp, navigate],
  );
  const lastScrollYRef = useRef(0);
  const isMobileMenuOpenRef = useRef(false);
  const isHiddenRef = useRef(false);
  const scrollTimeoutRef = useRef(null);
  const lastDirectionRef = useRef(null);
  const directionStartYRef = useRef(0);

  useEffect(() => {
    isMobileMenuOpenRef.current = isMobileMenuOpen;
  }, [isMobileMenuOpen]);

  useEffect(() => {
    isHiddenRef.current = isHidden;
    if (typeof document === 'undefined') return;

    const updateVisibleH = () => {
      const barH =
        getComputedStyle(document.documentElement)
          .getPropertyValue('--announcement-bar-h')
          .trim() || '32px';
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      const headerH = isDesktop ? '60px' : '64px';
      document.documentElement.style.setProperty(
        '--header-visible-h',
        isHidden ? '0px' : headerH,
      );
      document.documentElement.style.setProperty(
        '--announcement-bar-visible-h',
        isHidden ? '0px' : barH,
      );
    };

    updateVisibleH();
    const mq = window.matchMedia('(min-width: 1024px)');
    mq.addEventListener('change', updateVisibleH);
    return () => mq.removeEventListener('change', updateVisibleH);
  }, [isHidden]);

  useEffect(() => {
    const HIDE_AFTER_PX = 30;
    const SHOW_NEAR_TOP_PX = 50;
    const MIN_TRAVEL_TO_HIDE_PX = 6;
    const MIN_TRAVEL_TO_SHOW_PX = 35;
    const HIDE_DELAY_MS = 0;
    const SHOW_DELAY_MS = 180;
    const SCROLL_NOISE_THRESHOLD = 2;

    const clearPending = () => {
      if (scrollTimeoutRef.current != null) {
        window.clearTimeout(scrollTimeoutRef.current);
        scrollTimeoutRef.current = null;
      }
    };

    const handleScroll = () => {
      if (isMobileMenuOpenRef.current) return;
      const currentScrollY = window.scrollY;

      if (currentScrollY <= SHOW_NEAR_TOP_PX) {
        clearPending();
        if (isHiddenRef.current) setIsHidden(false);
        lastScrollYRef.current = currentScrollY;
        lastDirectionRef.current = null;
        directionStartYRef.current = currentScrollY;
        return;
      }

      const delta = currentScrollY - lastScrollYRef.current;
      if (Math.abs(delta) < SCROLL_NOISE_THRESHOLD) {
        lastScrollYRef.current = currentScrollY;
        return;
      }

      const direction = delta > 0 ? 'down' : 'up';

      if (lastDirectionRef.current !== direction) {
        lastDirectionRef.current = direction;
        directionStartYRef.current = currentScrollY;
        clearPending();
      }

      const traveled = Math.abs(currentScrollY - directionStartYRef.current);
      const minTravelRequired =
        direction === 'down' ? MIN_TRAVEL_TO_HIDE_PX : MIN_TRAVEL_TO_SHOW_PX;

      if (traveled < minTravelRequired) {
        lastScrollYRef.current = currentScrollY;
        return;
      }

      const nextHidden =
        direction === 'down' ? currentScrollY > HIDE_AFTER_PX : false;

      if (nextHidden === isHiddenRef.current) {
        lastScrollYRef.current = currentScrollY;
        return;
      }

      const delayMs = nextHidden ? HIDE_DELAY_MS : SHOW_DELAY_MS;
      clearPending();
      scrollTimeoutRef.current = window.setTimeout(() => {
        if (isMobileMenuOpenRef.current) return;
        if (nextHidden !== isHiddenRef.current) setIsHidden(nextHidden);
      }, delayMs);

      lastScrollYRef.current = currentScrollY;
    };

    const handleDrawerOpen = () => {
      clearPending();
      setIsHidden(true);
    };
    const handleDrawerClose = () => {
      clearPending();
      if (!isMobileMenuOpenRef.current) setIsHidden(false);
    };

    let tabClickPauseUntil = 0;
    const handleTabClick = () => {
      tabClickPauseUntil = Date.now() + 300;
    };

    const wrappedHandleScroll = () => {
      if (Date.now() < tabClickPauseUntil) return;
      handleScroll();
    };

    lastScrollYRef.current = window.scrollY;
    directionStartYRef.current = window.scrollY;

    window.addEventListener('scroll', wrappedHandleScroll, {passive: true});
    window.addEventListener('shadeDrawerOpen', handleDrawerOpen);
    window.addEventListener('shadeDrawerClose', handleDrawerClose);
    window.addEventListener('productTabClick', handleTabClick);

    return () => {
      clearPending();
      window.removeEventListener('scroll', wrappedHandleScroll);
      window.removeEventListener('shadeDrawerOpen', handleDrawerOpen);
      window.removeEventListener('shadeDrawerClose', handleDrawerClose);
      window.removeEventListener('productTabClick', handleTabClick);
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      if (isMobileMenuOpenRef.current) {
        setIsMobileMenuOpen(false);
        setIsHidden(false);
        lastScrollYRef.current = window.scrollY;
        lastDirectionRef.current = null;
        directionStartYRef.current = window.scrollY;
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    setIsHidden(true);
    lastScrollYRef.current = window.scrollY;

    const currentState =
      typeof window !== 'undefined' ? window.history.state : null;
    window.history.pushState(
      {...(currentState ?? {}), mobileMenuOpen: true},
      '',
    );

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (window.history.state?.mobileMenuOpen) window.history.back();
        else setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 z-[10000]"
        style={{
          top: isHidden
            ? 'calc(-1 * (var(--announcement-bar-h) + var(--header-h)))'
            : '0px',
          transition: isHidden
            ? 'top 0.25s cubic-bezier(0.4, 0, 1, 1)'
            : 'top 0.5s cubic-bezier(0.0, 0, 0.2, 1)',
        }}
      >
        <AnnouncementBar />
        <header className="w-full bg-white shadow-sm">
      <nav className="h-[64px] lg:h-[60px] relative">
        <div className="hidden lg:grid grid-cols-3 items-center h-full min-w-0 px-4 xl:px-8">
          <div className="flex flex-row items-center justify-end gap-3 xl:gap-6 min-w-0">
            <div className="relative group">
              <span
                className={`${navLinkClasses} relative z-[10001] cursor-default`}
              >
                {lang === 'fr' ? 'MAGASINER' : 'SHOP'}
              </span>
              <div className="absolute top-full left-0 w-[220px] max-w-[220px] min-w-0 z-[10000] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="h-2" />
                <div className={navDropdownPanelClasses}>
                  {categories.map((cat) => (
                    <a
                      key={cat.slug}
                      href={lp(cat.url)}
                      className={navDropdownLinkClasses}
                    >
                      {catName(cat)}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative group">
              <span
                className={`${navLinkClasses} relative z-[10001] cursor-pointer`}
              >
                {lang === 'fr' ? 'DIAGNOSTIC' : 'DIAGNOSIS'}
              </span>
              <div className="absolute top-full left-0 w-[220px] max-w-[220px] min-w-0 z-[10000] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="h-2" />
                <div className={navDropdownPanelClasses}>
                  <Link
                    to={lp('/nail-diagnosis')}
                    className={navDropdownLinkClasses}
                  >
                    {lang === 'fr' ? 'QUIZ ONGLES' : 'NAIL QUIZ'}
                  </Link>
                  <Link
                    to={lp('/face-concerns')}
                    className={navDropdownLinkClasses}
                  >
                    {lang === 'fr' ? 'QUIZ PEAU' : 'SKIN QUIZ'}
                  </Link>
                </div>
              </div>
            </div>

            <Link to={lp('/blog')} className={navLinkClasses} prefetch="intent">
              {lang === 'fr' ? 'BLOGUE' : 'BLOG'}
            </Link>
          </div>

          <div className="flex items-center justify-center mx-3 xl:mx-6 min-w-0 w-full">
            <div className="w-full max-w-[180px] xl:max-w-[216px]">
              <MavalaLogo width={216} />
            </div>
          </div>

          <div className="flex flex-row items-center justify-start gap-1 xl:gap-3 2xl:gap-5 min-w-0">
            <Link to={lp('/the-brand')} className={navLinkClasses} prefetch="intent">
              {lang === 'fr' ? 'LA MARQUE' : 'THE BRAND'}
            </Link>

            <Link to="/search" className={navLinkClasses} prefetch="intent">
              {lang === 'fr' ? 'RECHERCHE' : 'SEARCH'}
            </Link>

            {isLoggedIn ? (
              <div className="relative group shrink-0 outline-none">
                <span
                  className={`${navLinkClasses} relative z-[10001] cursor-default inline-flex max-w-[120px] sm:max-w-[140px] xl:max-w-[180px]`}
                  title={customerEmail || customerFirstName || undefined}
                >
                  <span className="truncate">
                    {customerFirstName
                      ? customerFirstName.toUpperCase()
                      : displayName.toUpperCase()}
                  </span>
                  <span className="ml-1 text-[10px] opacity-70" aria-hidden>
                    ▾
                  </span>
                </span>
                <div className="absolute top-full right-0 z-[10000] min-w-0 max-w-[240px] opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200">
                  <div className="h-2" />
                  <div className="min-w-[200px] max-w-[240px] overflow-hidden bg-white shadow-xl py-2 flex flex-col border border-gray-100">
                    <Link to="/account" className={navDropdownLinkClasses}>
                      Account
                    </Link>
                    <Form method="post" action="/account/logout" className="w-full min-w-0">
                      <button
                        type="submit"
                        className={`${navDropdownLinkClasses} bg-transparent border-0 cursor-pointer`}
                      >
                        Sign out
                      </button>
                    </Form>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/login" className={navLinkClasses}>
                {lang === 'fr' ? 'CONNEXION' : 'SIGN IN'}
              </Link>
            )}

            <LanguageToggle variant="header" className="shrink-0" />

            <Link
              to="/cart"
              className={`${navLinkClasses} inline-flex items-center justify-center`}
              aria-label={
                cartItemCount > 0
                  ? `Shopping bag, ${cartItemCount} items`
                  : 'Shopping bag'
              }
            >
              <span className="relative inline-flex items-center justify-center">
                <BagIcon className="w-[22px] h-[22px]" />
                {cartItemCount > 0 ? (
                  <span className="absolute -top-2 -right-3 min-w-[18px] h-[18px] px-0.5 rounded-full bg-[#a71830] text-white text-[10px] font-semibold leading-[18px] text-center tabular-nums">
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </span>
                ) : null}
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile: menu | centered logo | search + stacked cart / EN */}
        <div className="lg:hidden grid grid-cols-[auto_1fr_auto] items-center gap-1 h-full px-2.5 min-w-0">
          <div className="flex items-center justify-start shrink-0">
            <button
              type="button"
              className="p-0.5 text-gray-900 shrink-0 bg-transparent border-0 appearance-none shadow-none rounded-md transition-colors duration-200 hover:bg-gray-100 active:bg-gray-200"
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          <div className="flex justify-center items-center min-w-0 overflow-hidden w-full translate-x-2 mobile-header-logo">
            <MavalaLogo width={176} />
          </div>

          <div className="flex items-center gap-3 max-md:gap-2.5 justify-end shrink-0">
            <Link
              to={lp('/search')}
              prefetch="render"
              tabIndex={-1}
              aria-hidden
              className="sr-only"
            >
              {lang === 'fr' ? 'Recherche' : 'Search'}
            </Link>
            <button
              type="button"
              className="p-0.5 text-gray-900 shrink-0 max-md:-translate-x-0.5 bg-transparent border-0 appearance-none rounded-md transition-colors duration-200 hover:bg-gray-100 active:bg-gray-200"
              aria-label={lang === 'fr' ? 'Recherche' : 'Search'}
              onClick={openMobileSearch}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            <div className="flex flex-col items-center justify-center gap-0 shrink-0 -mt-0.5">
              <Link
                to="/cart"
                className="order-1 p-0 text-[rgba(167,24,48,0.996)] leading-none"
                aria-label={
                  cartItemCount > 0
                    ? `Shopping bag, ${cartItemCount} items`
                    : 'Shopping bag'
                }
              >
                <span className="relative inline-flex">
                  <BagIcon className="w-5 h-5" />
                  {cartItemCount > 0 ? (
                    <span className="absolute -top-1 -right-2 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#a71830] text-white text-[8px] font-semibold leading-[14px] text-center tabular-nums">
                      {cartItemCount > 99 ? '99+' : cartItemCount}
                    </span>
                  ) : null}
                </span>
              </Link>
              <LanguageToggle variant="header" stacked className="order-2" />
            </div>
          </div>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[10010] bg-white">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute top-5 left-4 p-3 bg-white rounded-md shadow-sm hover:bg-gray-50"
            onClick={() => {
              if (window.history.state?.mobileMenuOpen) window.history.back();
              else setIsMobileMenuOpen(false);
            }}
          >
            <svg
              className="w-6 h-6 text-gray-800"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="pt-[calc(var(--announcement-bar-h)_+_var(--header-h-mobile))] max-h-screen overflow-y-auto">
            <div className="flex flex-col p-8 space-y-6 text-center">
              <details className="group/shop">
                <summary className="list-none cursor-pointer text-[28px] font-['Archivo'] font-normal uppercase tracking-[0.5px] text-gray-900 flex items-center justify-center gap-2">
                  <span className="group-open/shop:hidden">+</span>
                  <span className="hidden group-open/shop:inline">−</span>
                  <span>{lang === 'fr' ? 'Magasiner' : 'Shop'}</span>
                </summary>
                <div className="space-y-3 mt-4">
                  {categories.map((cat) => (
                    <a
                      key={cat.slug}
                      href={lp(cat.url)}
                      className="block text-[18px] font-['Archivo'] uppercase tracking-[0.2px] text-gray-800 hover:text-red-700 transition-colors w-full text-center py-2"
                      onClick={closeMobileMenu}
                    >
                      {catName(cat)}
                    </a>
                  ))}
                </div>
              </details>

              <details className="group/diagnosis">
                <summary className="list-none cursor-pointer text-[28px] font-['Archivo'] font-normal uppercase tracking-[0.5px] text-gray-900 flex items-center justify-center gap-2">
                  <span className="group-open/diagnosis:hidden">+</span>
                  <span className="hidden group-open/diagnosis:inline">−</span>
                  <span>{lang === 'fr' ? 'Diagnostic' : 'Diagnosis'}</span>
                </summary>
                <div className="space-y-3 mt-4">
                  <Link
                    to={lp('/nail-diagnosis')}
                    className="block text-[18px] font-['Archivo'] uppercase tracking-[0.2px] text-gray-800 hover:text-red-700 transition-colors w-full text-center py-2"
                    onClick={closeMobileMenu}
                  >
                    {lang === 'fr' ? 'QUIZ ONGLES' : 'NAIL QUIZ'}
                  </Link>
                  <Link
                    to={lp('/face-concerns')}
                    className="block text-[18px] font-['Archivo'] uppercase tracking-[0.2px] text-gray-800 hover:text-red-700 transition-colors w-full text-center py-2"
                    onClick={closeMobileMenu}
                  >
                    {lang === 'fr' ? 'QUIZ PEAU' : 'SKIN QUIZ'}
                  </Link>
                </div>
              </details>

              <Link
                to={lp('/blog')}
                className="text-[28px] font-['Archivo'] font-normal uppercase tracking-[0.5px] text-gray-900 hover:text-red-700 transition-colors"
                onClick={closeMobileMenu}
                prefetch="intent"
              >
                {lang === 'fr' ? 'Blogue' : 'Blog'}
              </Link>

              <Link
                to={lp('/the-brand')}
                className="text-[28px] font-['Archivo'] font-normal uppercase tracking-[0.5px] text-gray-900 hover:text-red-700 transition-colors"
                onClick={closeMobileMenu}
                prefetch="intent"
              >
                {lang === 'fr' ? 'La marque' : 'The Brand'}
              </Link>

              <button
                type="button"
                className="text-[28px] font-['Archivo'] font-normal uppercase tracking-[0.5px] text-gray-900 hover:text-red-700 transition-colors bg-transparent border-0 cursor-pointer"
                onClick={openMobileSearch}
              >
                {lang === 'fr' ? 'Recherche' : 'Search'}
              </button>

              {isLoggedIn ? (
                <div className="flex flex-col gap-3 w-full">
                  <div className="text-[22px] font-['Archivo'] font-normal tracking-[0.5px] text-gray-900">
                    <span className="block text-[14px] uppercase tracking-wider text-gray-500 mb-1">
                      Signed in
                    </span>
                    <span className="block text-[28px] uppercase tracking-[0.5px]">
                      {customerFirstName || displayName}
                    </span>
                    {customerEmail ? (
                      <span className="block text-[15px] normal-case text-gray-600 mt-2 break-all">
                        {customerEmail}
                      </span>
                    ) : null}
                  </div>
                  <Link
                    to="/account"
                    className="text-[28px] font-['Archivo'] font-normal uppercase tracking-[0.5px] text-gray-900 hover:text-red-700 transition-colors"
                    onClick={closeMobileMenu}
                  >
                    My account
                  </Link>
                  <Form method="post" action="/account/logout" className="w-full">
                    <button
                      type="submit"
                      className="text-[28px] font-['Archivo'] font-normal uppercase tracking-[0.5px] text-gray-900 hover:text-red-700 transition-colors w-full bg-transparent border-0 cursor-pointer"
                      onClick={closeMobileMenu}
                    >
                      Sign out
                    </button>
                  </Form>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="text-[28px] font-['Archivo'] font-normal uppercase tracking-[0.5px] text-gray-900 hover:text-red-700 transition-colors"
                  onClick={closeMobileMenu}
                >
                  {lang === 'fr' ? 'Connexion' : 'Sign In'}
                </Link>
              )}

              <Link
                to="/cart"
                className="text-[28px] font-['Archivo'] font-normal uppercase tracking-[0.5px] text-gray-900 hover:text-red-700 transition-colors inline-flex items-center justify-center gap-2"
                onClick={closeMobileMenu}
              >
                Bag
                {cartItemCount > 0 ? (
                  <span className="text-[18px] font-semibold tabular-nums bg-[#a71830] text-white rounded-full min-w-[28px] px-2 py-0.5">
                    {cartItemCount > 99 ? '99+' : cartItemCount}
                  </span>
                ) : null}
              </Link>
            </div>
          </div>
        </div>
      )}
        </header>
        <input
          id="mobile-search-bridge"
          ref={mobileSearchBridgeRef}
          type="text"
          inputMode="search"
          aria-hidden="true"
          tabIndex={-1}
          autoComplete="off"
          className="lg:hidden sr-only"
        />
      </div>
    </>
  );
}
