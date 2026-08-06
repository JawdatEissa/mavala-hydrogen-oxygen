import {CartForm} from '@shopify/hydrogen';
import {useEffect, useRef, useState} from 'react';
import {useLocale} from '~/lib/useLocale';

/**
 * @param {{
 *   analytics?: unknown;
 *   children: React.ReactNode;
 *   disabled?: boolean;
 *   lines: Array<OptimisticCartLineInput>;
 *   onClick?: () => void;
 *   onAdded?: () => void;
 *   className?: string;
 * }}
 */
export function AddToCartButton({
  analytics,
  children,
  disabled,
  lines,
  onClick,
  onAdded,
  className,
  plain = false,
}) {
  const _lang = useLocale();
  const _t = (en, fr) => (_lang === 'fr' ? fr : en);
  const [showAdded, setShowAdded] = useState(false);
  const prevStateRef = useRef('idle');
  // Stable ref so the effect doesn't need onAdded in its dependency array
  const onAddedRef = useRef(onAdded);
  onAddedRef.current = onAdded;

  return (
    <CartForm route="/cart" inputs={{lines}} action={CartForm.ACTIONS.LinesAdd}>
      {(fetcher) => {
        const isAdding = fetcher.state !== 'idle';

        useEffect(() => {
          if (prevStateRef.current !== 'idle' && fetcher.state === 'idle') {
            setShowAdded(true);
            onAddedRef.current?.();
            const timer = setTimeout(() => setShowAdded(false), 1500);
            return () => clearTimeout(timer);
          }
          prevStateRef.current = fetcher.state;
        }, [fetcher.state]);

        return (
          <>
            <input
              name="analytics"
              type="hidden"
              value={JSON.stringify(analytics)}
            />
            <button
              type="submit"
              onClick={onClick}
              disabled={disabled ?? isAdding}
              className={`group cursor-pointer disabled:cursor-not-allowed ${className} ${isAdding ? 'animate-pulse' : ''} ${showAdded ? '!bg-green-700' : ''} transition-all duration-150`}
            >
              {isAdding ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span className="text-white font-extralight text-[15px] uppercase tracking-[0.2em]">
                    {_t('Adding...', 'Ajout...')}
                  </span>
                </>
              ) : showAdded ? (
                <>
                  <svg
                    className="h-5 w-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                  <span className="text-white font-extralight text-[15px] uppercase tracking-[0.2em]">
                    {_t('Added', 'Ajouté')}
                  </span>
                </>
              ) : plain ? (
                children
              ) : (
                <span className="inline-flex items-center gap-[inherit] transition-transform duration-200 ease-out group-hover:-translate-x-2">
                  {children}
                  <span
                    aria-hidden="true"
                    className="text-white/70 text-[12px] leading-none opacity-0 -translate-x-1 transition-all duration-200 ease-out group-hover:opacity-100 group-hover:translate-x-0"
                  >
                    →
                  </span>
                </span>
              )}
            </button>
          </>
        );
      }}
    </CartForm>
  );
}

/** @typedef {import('react-router').FetcherWithComponents} FetcherWithComponents */
/** @typedef {import('@shopify/hydrogen').OptimisticCartLineInput} OptimisticCartLineInput */
