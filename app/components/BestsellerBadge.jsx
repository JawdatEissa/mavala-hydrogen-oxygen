import {BESTSELLER_BADGE_TEXT} from '~/lib/bestsellers';

/**
 * @param {{text?: string}} props
 */
export function BestsellerBadge({text}) {
  const label = (text ?? BESTSELLER_BADGE_TEXT).trim();
  if (!label) return null;
  return (
    <div className="absolute left-1 top-1 z-10 inline-flex rounded-[2px] border border-[#e4e4e4] bg-white px-[6.9px] py-[5px] shadow-[0_1px_1px_rgba(0,0,0,0.04)] md:left-2 md:top-2">
      <span className="bestseller-badge-text font-['Archivo'] text-[8.5px] font-medium uppercase leading-[1.05] tracking-[0.08em] text-[#7f7f7f]">
        {label}
      </span>
    </div>
  );
}
