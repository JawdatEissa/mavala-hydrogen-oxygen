import {Link} from 'react-router';

/**
 * Full-bleed autoplay hero (muted loop) from a direct MP4 URL (e.g. Shopify CDN).
 * Optional `mobileSrc` — portrait 9:16 asset (same approach as mavala.com corporate).
 *
 * @param {{src: string; mobileSrc?: string; overlay?: {ctaLabel?: string; ctaTo?: string}}} props
 */
const VIDEO_PROPS = {
  autoPlay: true,
  muted: true,
  loop: true,
  playsInline: true,
  preload: 'auto',
  title:
    'MAVALA Switzerland — Swiss nail care, hand care and eye beauty since 1959',
};

const VIDEO_CLASS =
  'absolute inset-0 w-full h-full border-0 object-cover object-center pointer-events-none';

export function HeroVideo({src, mobileSrc, overlay}) {
  return (
    <section
      {...(overlay ? {'data-home-hero': true} : {})}
      className="relative w-full overflow-hidden bg-black h-[85vh] md:h-[calc(100vh-var(--announcement-bar-h)-var(--header-h-desktop))]"
    >
      {mobileSrc ? (
        <video {...VIDEO_PROPS} src={mobileSrc} className={`${VIDEO_CLASS} md:hidden`} />
      ) : null}
      <video
        {...VIDEO_PROPS}
        src={src}
        className={`${VIDEO_CLASS}${mobileSrc ? ' hidden md:block' : ''}`}
      />
      {overlay ? (
        <div className="absolute bottom-[clamp(0.2rem,1vh,0.4rem)] md:bottom-[clamp(0.2rem,1vh,0.4rem)] left-1/2 -translate-x-1/2 w-full max-w-[min(420px,calc(100%-13rem))] px-4">
          <Link
            to={overlay.ctaTo ?? '/the-brand'}
            prefetch="intent"
            className="flex items-center justify-center gap-2 w-full bg-white py-3.5 rounded-md font-['Archivo'] text-sm font-semibold uppercase tracking-[1.5px] text-[#1C1C1C] no-underline hover:no-underline hover:bg-white/95 transition-colors"
          >
            {overlay.ctaLabel}
          </Link>
        </div>
      ) : null}
    </section>
  );
}
