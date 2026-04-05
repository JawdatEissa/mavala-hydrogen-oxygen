import {BESTSELLER_BADGE_TEXT} from '~/lib/bestsellers';

/**
 * @param {{text?: string}} props
 */
export function BestsellerBadge({text}) {
  const label = (text ?? BESTSELLER_BADGE_TEXT).trim();
  if (!label) return null;
  return (
    <div className="absolute top-2 left-2 z-10 bg-white border border-gray-200 rounded px-1 py-0.5 shadow-[0_1px_1px_rgba(0,0,0,0.04)] inline-flex">
      <span className="font-['Archivo'] text-[10px] leading-tight font-medium uppercase tracking-[0.08em] text-gray-500">
        {label}
      </span>
    </div>
  );
}
