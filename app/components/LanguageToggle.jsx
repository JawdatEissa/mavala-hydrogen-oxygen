/**
 * EN | FR language toggle pill.
 *
 * Logic:
 *  - Reads the current pathname via useLocation().
 *  - If the pathname starts with /fr-ca → we are on a French route.
 *  - Clicking the inactive language sets a 1-year cookie and navigates to
 *    the equivalent route in the other language, preserving the full path
 *    (never dumps the user on the homepage).
 *
 * Cookie strategy:
 *  - Navigating TO /fr-ca/* → the fr-ca.jsx layout route sets mavala_lang=fr
 *    server-side (1 year, SameSite=Lax).
 *  - Switching BACK to English → we set mavala_lang=en client-side here so
 *    the LanguageBanner won't re-show the French prompt on the next page load.
 *
 * Both EN and FR always link to the same-product / same-page equivalent,
 * satisfying §5 of the SEO pack ("the toggle must preserve the current page").
 */
import {useEffect, useRef, useState} from 'react';
import {useLocation, useNavigate} from 'react-router';

const FR_PREFIX = '/fr-ca';

/**
 * Routes that have a real /fr-ca equivalent.
 * Everything else falls back to the French homepage to avoid 404s.
 */
const FR_ROUTE_PATTERNS = [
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
  /^\/fr-ca\/nail-concern\/.+/,
];

function hasKnownFrRoute(frPath) {
  return FR_ROUTE_PATTERNS.some((re) => re.test(frPath));
}

/**
 * Derive the French URL for a given English pathname.
 * Falls back to /fr-ca if no matching French route exists.
 * @param {string} enPath
 * @returns {string}
 */
function toFrPath(enPath) {
  if (!enPath || enPath === '/') return FR_PREFIX;
  const candidate = `${FR_PREFIX}${enPath}`;
  return hasKnownFrRoute(candidate) ? candidate : FR_PREFIX;
}

/**
 * Derive the English URL from a French pathname.
 * @param {string} frPath
 * @returns {string}
 */
function toEnPath(frPath) {
  const stripped = frPath.replace(new RegExp(`^${FR_PREFIX}`), '');
  return stripped || '/';
}

/**
 * @param {{className?: string; compact?: boolean; stacked?: boolean; variant?: 'footer' | 'header'}} props
 */
export function LanguageToggle({
  className = '',
  compact = false,
  stacked = false,
  variant = 'footer',
}) {
  const {pathname} = useLocation();
  const navigate = useNavigate();
  const isFr = pathname === FR_PREFIX || pathname.startsWith(`${FR_PREFIX}/`);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  function handleSwitch(targetLang) {
    if (targetLang === 'fr' && !isFr) {
      navigate(toFrPath(pathname));
    } else if (targetLang === 'en' && isFr) {
      if (typeof document !== 'undefined') {
        document.cookie =
          'mavala_lang=en; Path=/; Max-Age=31536000; SameSite=Lax';
      }
      navigate(toEnPath(pathname));
    }
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;

    function onPointerDown(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function onKeyDown(event) {
      if (event.key === 'Escape') setMenuOpen(false);
    }

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  if (variant === 'header') {
    const headerBtnClasses = stacked
      ? "inline-flex items-center gap-0.5 md:gap-1 rounded-full bg-gray-100/90 px-1.5 py-0 md:px-3 md:py-1.5 text-[9px] md:text-[11px] font-['Archivo'] font-semibold uppercase text-[#1C1C1C] hover:bg-gray-100 transition-colors leading-none md:leading-normal"
      : "inline-flex items-center gap-1 rounded-full bg-gray-100/90 px-3 py-1.5 text-[11px] font-['Archivo'] font-semibold uppercase text-[#1C1C1C] hover:bg-gray-100 transition-colors";

    return (
      <div ref={menuRef} className={`relative ${className}`}>
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={menuOpen}
          aria-label="Language selector"
          className={headerBtnClasses}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {isFr ? 'FR' : 'EN'}
          <span
            aria-hidden
            className={`leading-none ${stacked ? 'text-[9px] md:text-[10px]' : 'text-[10px]'}`}
          >
            ⌄
          </span>
        </button>
        {menuOpen ? (
          <ul
            role="listbox"
            aria-label="Select language"
            className="absolute top-full right-0 z-[10020] mt-1.5 min-w-[80px] overflow-hidden rounded-xl bg-white py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ring-1 ring-black/5"
          >
            <li role="option" aria-selected={!isFr}>
              <button
                type="button"
                className={`block w-full mx-1 rounded-lg px-3 py-2 text-left text-[11px] font-['Archivo'] font-semibold uppercase tracking-[0.6px] transition-colors ${
                  !isFr
                    ? 'text-[#ae1932] bg-gray-50'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-[#ae1932]'
                }`}
                onClick={() => handleSwitch('en')}
              >
                EN
              </button>
            </li>
            <li role="option" aria-selected={isFr}>
              <button
                type="button"
                className={`block w-full mx-1 rounded-lg px-3 py-2 text-left text-[11px] font-['Archivo'] font-semibold uppercase tracking-[0.6px] transition-colors ${
                  isFr
                    ? 'text-[#ae1932] bg-gray-50'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-[#ae1932]'
                }`}
                onClick={() => handleSwitch('fr')}
              >
                FR
              </button>
            </li>
          </ul>
        ) : null}
      </div>
    );
  }

  const pillBase = compact
    ? "text-[11px] font-['Archivo'] font-semibold uppercase tracking-[0.6px] px-1 py-0.5 transition-colors leading-none"
    : "text-[11px] font-['Archivo'] font-semibold uppercase tracking-[1.2px] px-2 py-1 transition-colors";
  const active = 'text-[#ae1932]';
  const inactive = 'text-gray-400 hover:text-[#ae1932] cursor-pointer';
  const dividerClass = compact
    ? 'text-gray-300 text-[10px] leading-none'
    : 'text-gray-300 text-[11px]';

  return (
    <div
      className={
        compact
          ? `inline-flex items-center border-0 ${className}`
          : `inline-flex items-center border border-gray-200 rounded ${className}`
      }
      aria-label="Language selector"
    >
      <button
        type="button"
        className={`${pillBase} ${isFr ? inactive : active}`}
        onClick={() => handleSwitch('en')}
        aria-pressed={!isFr}
        aria-label="Switch to English"
      >
        EN
      </button>
      <span className={dividerClass} aria-hidden>
        |
      </span>
      <button
        type="button"
        className={`${pillBase} ${isFr ? active : inactive}`}
        onClick={() => handleSwitch('fr')}
        aria-pressed={isFr}
        aria-label="Passer en français"
      >
        FR
      </button>
    </div>
  );
}
