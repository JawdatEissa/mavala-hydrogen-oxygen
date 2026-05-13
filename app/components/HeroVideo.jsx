/**
 * Full-bleed autoplay hero (muted loop) from a direct MP4 URL (e.g. Shopify CDN).
 *
 * @param {{src: string}} props
 */
export function HeroVideo({src}) {
  return (
    <section className="w-full bg-white">
      <div
        className="md:hidden relative w-full overflow-hidden bg-black"
        style={{height: '56.25vw'}}
      >
        <video
          src={src}
          className="absolute inset-0 w-full h-full border-0 object-cover pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          title="MAVALA Switzerland — Swiss nail care, hand care and eye beauty since 1959"
        />
      </div>

      <div className="hidden md:block relative w-full h-[92vh] overflow-hidden bg-black">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: 'max(100%, 163.56vh)',
            height: 'max(92vh, 56.25vw)',
          }}
        >
          <video
            src={src}
            className="w-full h-full border-0 object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            title="MAVALA Switzerland — Swiss nail care, hand care and eye beauty since 1959"
          />
        </div>
      </div>
    </section>
  );
}
