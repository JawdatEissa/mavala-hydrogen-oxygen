/**
 * ChatWidget - Floating chatbot launcher.
 *
 * Rendered from `app/root.jsx` so the launcher is visible on every route.
 * On mobile the panel opens as a full-height bottom sheet with a backdrop.
 * On the homepage, the FAB stays hidden while the hero is in view and fades
 * in once the user scrolls past it.
 * On mobile product pages, the FAB stays hidden until the user scrolls down
 * to the share row (`[data-pdp-chat-reveal]`), then hides again when they
 * scroll back up to the product-details tabs (`[data-pdp-chat-hide]`).
 */

import {useState, useCallback, useEffect} from 'react';
import {useLocation} from 'react-router';
import {motion, AnimatePresence} from 'framer-motion';
import ChatPanel from './ChatPanel.jsx';
import {useT} from '~/lib/useLocale';

const MOBILE_MQ = '(max-width: 767px)';

function isHomePath(pathname) {
  return pathname === '/' || pathname === '/fr-ca';
}

function isProductPath(pathname) {
  return /^\/(?:fr-ca\/)?products\/[^/]+$/.test(pathname);
}

function readIsMobileViewport() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia(MOBILE_MQ).matches
  );
}

/**
 * @param {{isLoggedIn?: boolean}} props
 */
export default function ChatWidget({isLoggedIn = false}) {
  const t = useT();
  const {pathname} = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [fabSuppressedByHero, setFabSuppressedByHero] = useState(false);
  const [fabSuppressedByPdp, setFabSuppressedByPdp] = useState(() =>
    readIsMobileViewport() && isProductPath(
      typeof window !== 'undefined' ? window.location.pathname : '',
    ),
  );
  const [isMobileViewport, setIsMobileViewport] = useState(readIsMobileViewport);

  const toggleChat = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeChat = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);
    const syncViewport = () => setIsMobileViewport(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);
    return () => mq.removeEventListener('change', syncViewport);
  }, []);

  useEffect(() => {
    if (!isHomePath(pathname)) {
      setFabSuppressedByHero(false);
      return undefined;
    }

    setFabSuppressedByHero(true);

    let observer;
    let rafId = 0;
    let cancelled = false;

    const attachObserver = () => {
      if (cancelled) return;

      const target = document.querySelector('[data-home-hero]');
      if (!target) {
        rafId = requestAnimationFrame(attachObserver);
        return;
      }

      setFabSuppressedByHero(true);

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!cancelled) {
            setFabSuppressedByHero(entry.isIntersecting);
          }
        },
        {threshold: 0},
      );

      observer.observe(target);
    };

    attachObserver();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!isProductPath(pathname) || !isMobileViewport) {
      setFabSuppressedByPdp(false);
      return undefined;
    }

    setFabSuppressedByPdp(true);

    let pollId = 0;
    let scrollRafId = 0;
    let cancelled = false;
    let lastScrollY = 0;
    let suppressed = true;

    const syncPdpFab = () => {
      if (cancelled) return;

      const reveal = document.querySelector('[data-pdp-chat-reveal]');
      const hide = document.querySelector('[data-pdp-chat-hide]');
      if (!reveal || !hide) return;

      const scrollY = window.scrollY;
      const scrollingDown = scrollY > lastScrollY + 2;
      const scrollingUp = scrollY < lastScrollY - 2;
      lastScrollY = scrollY;

      const vh = window.innerHeight;
      const revealTop = reveal.getBoundingClientRect().top;
      const hideTop = hide.getBoundingClientRect().top;
      const hideBottom = hide.getBoundingClientRect().bottom;
      const shareReached = revealTop < vh * 0.92;
      const atProductDetails =
        hideTop <= vh * 0.62 && hideBottom > 0;

      if (!shareReached) {
        suppressed = true;
      } else if (scrollingDown) {
        suppressed = false;
      } else if (scrollingUp && atProductDetails) {
        suppressed = true;
      }

      setFabSuppressedByPdp(suppressed);
    };

    const scheduleSync = () => {
      if (scrollRafId) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = 0;
        syncPdpFab();
      });
    };

    const attach = () => {
      if (cancelled) return;

      const reveal = document.querySelector('[data-pdp-chat-reveal]');
      const hide = document.querySelector('[data-pdp-chat-hide]');
      if (!reveal || !hide) {
        pollId = requestAnimationFrame(attach);
        return;
      }

      lastScrollY = window.scrollY;
      suppressed = true;
      setFabSuppressedByPdp(true);
      syncPdpFab();

      window.addEventListener('scroll', scheduleSync, {passive: true});
      window.addEventListener('resize', scheduleSync);
    };

    attach();

    return () => {
      cancelled = true;
      cancelAnimationFrame(pollId);
      cancelAnimationFrame(scrollRafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, [pathname, isMobileViewport]);

  const showFab = !isOpen && !fabSuppressedByHero && !fabSuppressedByPdp;

  return (
    <>
      {/* ── Mobile backdrop ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            className="fixed inset-0 z-40 bg-black/40 sm:hidden"
            onClick={closeChat}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* ── FAB launcher ── */}
      <AnimatePresence>
        {showFab && (
          <motion.button
            type="button"
            initial={{opacity: 0, y: 12, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.96}}
            transition={{duration: 0.28, ease: 'easeOut'}}
            onClick={toggleChat}
            className="chat-fab fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 h-14 rounded-full cursor-pointer bg-[#E31837] text-white shadow-lg shadow-[#E31837]/40 hover:bg-[#C4152F] hover:shadow-xl hover:shadow-[#E31837]/50 hover:ring-2 hover:ring-white/30 transition-all duration-200 flex items-center gap-2.5 px-4 group"
            aria-label={t('Open Mavala Beauty Assistant', 'Ouvrir l\u2019assistante beauté Mavala')}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 shrink-0 group-hover:scale-110 transition-transform duration-200"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"
              />
            </svg>
            <span className="text-sm font-semibold tracking-wide pr-0.5">{t('Beauty Assistant', 'Assistante beauté')}</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Chat panel ── */}
      <AnimatePresence>
        {isOpen && <ChatPanel isLoggedIn={isLoggedIn} onClose={closeChat} />}
      </AnimatePresence>
    </>
  );
}
