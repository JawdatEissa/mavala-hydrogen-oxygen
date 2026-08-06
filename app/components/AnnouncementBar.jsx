import {useCallback, useEffect, useRef, useState} from 'react';
import {
  GIFT_LABEL_EN,
  GIFT_LABEL_FR,
  SHIPPING_FREE_THRESHOLD,
} from '~/config/shipping';
import {useT} from '~/lib/useLocale';

const ROTATE_MS = 5000;
const SWIPE_THRESHOLD_PX = 40;

const messageClasses =
  "font-['Archivo'] text-[13px] font-normal leading-tight tracking-[0.04em] text-white";

/** @type {ReadonlyArray<{id: string; messageEn: string; messageFr: string}>} */
const SLIDES = [
  {
    id: 'welcome10',
    messageEn: '10% off your first order over $49.99 CAD *',
    messageFr:
      '10 % de rabais sur votre première commande de 49,99 $ CAD et plus *',
  },
  {
    id: 'shipping',
    messageEn: `Free shipping on orders ${SHIPPING_FREE_THRESHOLD}+`,
    messageFr: `Livraison gratuite dès ${SHIPPING_FREE_THRESHOLD.replace('.', ',')} $`,
  },
  {
    id: 'gift',
    messageEn: GIFT_LABEL_EN,
    messageFr: GIFT_LABEL_FR,
  },
];

/**
 * @param {{message: string; className?: string}} props
 */
function AnnouncementMessage({message, className = ''}) {
  return <span className={`${messageClasses} ${className}`}>{message}</span>;
}

/**
 * Site-wide rotating announcement bar (fixed above header).
 */
export function AnnouncementBar() {
  const t = useT();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const intervalRef = useRef(null);
  const touchStartXRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const clearAutoRotate = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startAutoRotate = useCallback(() => {
    clearAutoRotate();
    if (prefersReducedMotion || isPaused) return;
    intervalRef.current = window.setInterval(goNext, ROTATE_MS);
  }, [clearAutoRotate, goNext, isPaused, prefersReducedMotion]);

  useEffect(() => {
    startAutoRotate();
    return clearAutoRotate;
  }, [startAutoRotate, clearAutoRotate]);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    const startX = touchStartXRef.current;
    if (startX == null) return;
    const endX = e.changedTouches[0]?.clientX ?? startX;
    const delta = endX - startX;
    touchStartXRef.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
    if (delta < 0) goNext();
    else goPrev();
  };

  const handlePause = () => setIsPaused(true);
  const handleResume = () => setIsPaused(false);

  const slide = SLIDES[activeIndex];
  const message = t(slide.messageEn, slide.messageFr);

  const transitionClass = prefersReducedMotion
    ? ''
    : 'transition-opacity duration-300 ease-in-out';

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="relative w-full h-[var(--announcement-bar-h,32px)] bg-[#ae1932] text-white shrink-0"
      onMouseEnter={handlePause}
      onMouseLeave={handleResume}
      onFocusCapture={handlePause}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) handleResume();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Desktop: center column aligns with header logo (3-col grid) */}
      <div
        className={`hidden lg:grid grid-cols-3 items-center h-full px-4 xl:px-8 ${transitionClass}`}
      >
        <div aria-hidden="true" />
        <div className="flex items-center justify-center min-w-0 mx-3 xl:mx-6 text-center lg:translate-x-5">
          <AnnouncementMessage message={message} className="truncate max-w-full" />
        </div>
        <div aria-hidden="true" />
      </div>

      {/* Mobile: viewport-centered */}
      <div
        className={`lg:hidden h-full flex items-center justify-center px-4 text-center min-w-0 ${transitionClass}`}
      >
        <AnnouncementMessage message={message} className="truncate max-w-full" />
      </div>
    </div>
  );
}
