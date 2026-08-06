/**
 * Soft geo / Accept-Language banner for French-preferring visitors.
 *
 * Rules (from §5 of the SEO pack):
 *  - Only shown to humans. The root loader filters bots by UA before passing
 *    `showBanner: true` — Googlebot (US IPs) never triggers this.
 *  - Shown when Accept-Language starts with "fr" AND no mavala_lang cookie is set.
 *  - Dismissed by:
 *      a) clicking the "Passer en français →" CTA  → navigate + cookie fr
 *      b) clicking the ✕  → set cookie mavala_lang=en so it won't re-show
 *  - Cookie persists 1 year, SameSite=Lax.
 *
 * Accessibility: focus-trapped within the banner, Escape dismisses it.
 */
import {useEffect, useRef, useState} from 'react';
import {useNavigate, useLocation} from 'react-router';

const FR_PREFIX = '/fr-ca';
const COOKIE_FR = 'mavala_lang=fr; Path=/; Max-Age=31536000; SameSite=Lax';
const COOKIE_EN = 'mavala_lang=en; Path=/; Max-Age=31536000; SameSite=Lax';

/** Routes that have a real /fr-ca equivalent (mirrors LanguageToggle). */
const FR_KNOWN_PATTERNS = [
  /^\/fr-ca\/?$/,
  /^\/fr-ca\/products\/.+/,
  /^\/fr-ca\/privacy-policy$/,
  /^\/fr-ca\/terms-and-conditions$/,
  /^\/fr-ca\/shipping-info$/,
  /^\/fr-ca\/nail-care$/,
  /^\/fr-ca\/color$/,
  /^\/fr-ca\/eye-beauty$/,
  /^\/fr-ca\/face-lips$/,
  /^\/fr-ca\/hand-care$/,
  /^\/fr-ca\/foot-care$/,
  /^\/fr-ca\/nail-diagnosis$/,
  /^\/fr-ca\/face-concerns$/,
  /^\/fr-ca\/the-brand$/,
  /^\/fr-ca\/blog$/,
  /^\/fr-ca\/blog\/.+/,
  /^\/fr-ca\/collections\/.+/,
  /^\/fr-ca\/stop-nail-biting-plan$/,
];

/**
 * @param {{
 *   primaryLang: string;
 *   persistedLang: string | null;
 *   isBot: boolean;
 * }} props
 */
export function LanguageBanner({primaryLang, persistedLang, isBot}) {
  const {pathname} = useLocation();
  const navigate = useNavigate();
  const dismissRef = useRef(null);

  // Determine whether to show. Don't show if:
  //  - It's a bot
  //  - A language cookie is already set
  //  - We're already on a fr-ca route
  //  - The browser does not prefer French
  const alreadyFr =
    pathname === FR_PREFIX || pathname.startsWith(`${FR_PREFIX}/`);
  const shouldShow =
    !isBot &&
    !persistedLang &&
    !alreadyFr &&
    primaryLang === 'fr';

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (shouldShow) {
      // Short delay so the page has settled before the banner slides in.
      const t = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(t);
    }
  }, [shouldShow]);

  // Dismiss — set EN cookie, hide.
  function dismiss() {
    if (typeof document !== 'undefined') {
      document.cookie = COOKIE_EN;
    }
    setVisible(false);
  }

  // Accept — navigate to French route; fr-ca.jsx layout sets the cookie.
  // Falls back to /fr-ca if the current page has no French equivalent.
  function acceptFr() {
    if (typeof document !== 'undefined') {
      document.cookie = COOKIE_FR;
    }
    const candidate = pathname === '/' ? FR_PREFIX : `${FR_PREFIX}${pathname}`;
    const frPath = FR_KNOWN_PATTERNS.some((re) => re.test(candidate))
      ? candidate
      : FR_PREFIX;
    navigate(frPath);
    setVisible(false);
  }

  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => {
      if (e.key === 'Escape') dismiss();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  // Focus the dismiss button when the banner appears.
  useEffect(() => {
    if (visible && dismissRef.current) {
      dismissRef.current.focus();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Langue / Language"
      aria-modal="false"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[99999] w-[calc(100%-2rem)] max-w-sm
        bg-white border border-gray-200 shadow-xl rounded-lg px-5 py-4
        animate-[slideUp_0.3s_ease-out]"
      style={{animation: 'slideUp 0.3s ease-out'}}
    >
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(1.5rem); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>

      <button
        type="button"
        ref={dismissRef}
        onClick={dismiss}
        aria-label="Fermer / Close"
        className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 transition-colors"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <p className="text-[13px] font-['Archivo'] text-gray-700 leading-snug pr-5">
        Ce site est disponible en français.
      </p>

      <button
        type="button"
        onClick={acceptFr}
        className="mt-3 w-full py-2 px-4 bg-[#ae1932] text-white text-[12px] font-['Archivo'] font-semibold uppercase tracking-[1px] rounded hover:bg-[#8e1228] transition-colors"
      >
        Visiter la boutique en français →
      </button>

      <button
        type="button"
        onClick={dismiss}
        className="mt-2 w-full py-1.5 text-[11px] text-gray-400 hover:text-gray-600 font-['Archivo'] uppercase tracking-[0.8px] transition-colors"
      >
        Continue in English
      </button>
    </div>
  );
}
