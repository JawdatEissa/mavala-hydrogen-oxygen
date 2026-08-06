/**
 * One-shot discount confirmation after a /discount/:code redirect.
 *
 * The notice is carried in the `?welcome=applied|unavailable` query param
 * (set by app/routes/discount.$code.jsx). A query param is used instead of a
 * session flash because it survives apex->www canonical redirects and other
 * cookie-domain edge cases. The param is cleared client-side after first paint
 * so it does not persist on refresh or get shared/bookmarked.
 */
import {useEffect, useRef, useState} from 'react';
import {useSearchParams} from 'react-router';

/** @typedef {'applied' | 'unavailable'} DiscountNotice */

const PARAM = 'welcome';

const COPY = {
  applied:
    "✓ Your 10% welcome discount is applied — it'll show at checkout on orders over $49.99 CAD.",
  unavailable: "That offer isn't available right now.",
};

export function DiscountNoticeBanner() {
  const [searchParams, setSearchParams] = useSearchParams();
  const dismissRef = useRef(null);

  // Capture the notice once on mount so clearing the URL param doesn't hide it.
  const [notice, setNotice] = useState(() => {
    const raw = searchParams.get(PARAM);
    return raw === 'applied' || raw === 'unavailable' ? raw : null;
  });
  const [dismissed, setDismissed] = useState(false);

  // Remove the param from the URL so a refresh won't re-show the banner.
  useEffect(() => {
    if (!searchParams.get(PARAM)) return;
    const next = new URLSearchParams(searchParams);
    next.delete(PARAM);
    setSearchParams(next, {replace: true, preventScrollReset: true});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const message = notice ? COPY[notice] : null;
  const visible = Boolean(message) && !dismissed;

  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setDismissed(true);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [visible]);

  useEffect(() => {
    if (visible && dismissRef.current) {
      dismissRef.current.focus();
    }
  }, [visible]);

  if (!visible) return null;

  const isSuccess = notice === 'applied';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`w-full px-4 py-3 shadow-sm border-b font-['Archivo'] text-[13px] leading-snug ${
        isSuccess
          ? 'bg-[#f8faf5] border-[#c5d9b8] text-[#272724]'
          : 'bg-[#fafafa] border-gray-200 text-gray-700'
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-start gap-3 pr-8">
        <p className="flex-1">{message}</p>
        <button
          type="button"
          ref={dismissRef}
          onClick={() => setDismissed(true)}
          aria-label="Dismiss"
          className="absolute top-3 right-4 text-gray-400 hover:text-gray-700 transition-colors"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
