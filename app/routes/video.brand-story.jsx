import {LANDING_HERO_VIDEO_URL, ABOUT_AND_BRAND_HERO_VIDEO_URL} from '~/config/hero-video-urls';
import {
  PROD_ORIGIN,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
} from '~/lib/seo';
import {Link} from 'react-router';

/** @type {Route.MetaFunction} */
export const meta = () => {
  const thumbnailUrl = `${PROD_ORIGIN}/brand-mission-1.jpg`;
  return [
    ...seoBuildMeta({
      title: 'MAVALA Switzerland Canada | Your Care. Your Style. Since 1959.',
      description:
        'Watch MAVALA Switzerland reinvent itself in Canada. Swiss-made nail care, hand care and eye beauty crafted with care, patience and naturalness in Geneva since 1959. Shop Mavala Canada for nail hardeners, nutritive creams, prostaglandin-free lash serums and over 100 Mini Color shades.',
      url: `${PROD_ORIGIN}/video/brand-story`,
      ogImage: thumbnailUrl,
      ogType: 'video.other',
    }),
    {property: 'og:video', content: LANDING_HERO_VIDEO_URL},
    {property: 'og:video:type', content: 'video/mp4'},
    {'script:ld+json': seoBreadcrumbJsonLd([
      {name: 'Home', url: '/'},
      {name: 'Brand Story Video', url: '/video/brand-story'},
    ])},
    {'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'MAVALA Switzerland Canada | Your Care. Your Style. Since 1959.',
      description:
        'MAVALA Switzerland reinvents itself in Canada. Discover Swiss-made nail care, nail polish, hand care and eye beauty products crafted with care, patience and naturalness in Geneva since 1959. Shop Mavala Canada for nail hardeners, nutritive creams, prostaglandin-free lash serums and over 100 Mini Color nail polish shades.',
      thumbnailUrl,
      uploadDate: '2025-01-01',
      contentUrl: LANDING_HERO_VIDEO_URL,
      embedUrl: LANDING_HERO_VIDEO_URL,
      publisher: {
        '@type': 'Organization',
        name: 'MAVALA Switzerland',
        url: PROD_ORIGIN,
      },
    }},
  ];
};

export default function BrandStoryVideo() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-5xl mx-auto px-4 pt-8 pb-12">
        <nav className="mb-6">
          <Link
            to="/"
            className="text-gray-400 hover:text-white text-sm font-['Archivo'] transition-colors"
          >
            &larr; Back to Home
          </Link>
        </nav>

        <h1 className="font-['Archivo'] text-2xl md:text-4xl text-white font-light mb-2">
          MAVALA Switzerland Canada
        </h1>
        <p className="font-['Archivo'] text-lg md:text-xl text-gray-300 font-light mb-8">
          Your Care. Your Style. Since 1959.
        </p>

        <div className="relative w-full overflow-hidden rounded-lg" style={{paddingBottom: '56.25%'}}>
          <video
            src={LANDING_HERO_VIDEO_URL}
            className="absolute inset-0 w-full h-full object-cover"
            controls
            autoPlay
            muted
            playsInline
            preload="auto"
            title="MAVALA Switzerland Canada — Swiss nail care, hand care and eye beauty since 1959"
          />
        </div>

        <div className="mt-8 max-w-3xl">
          <p className="font-['Archivo'] text-gray-300 text-base leading-relaxed mb-4">
            Founded in 1959 in Geneva, MAVALA Switzerland is an independent,
            family-owned laboratory dedicated to nail care, hand care and eye beauty.
            Every formula is developed and manufactured in Switzerland.
          </p>
          <p className="font-['Archivo'] text-gray-300 text-base leading-relaxed mb-8">
            Today, MAVALA is trusted in over 100 countries. In Canada, MAVALA is
            proudly distributed by Vanir Merchants. Explore Swiss nail hardeners,
            nutritive creams, prostaglandin-free lash and brow serums, and over
            100 shades of Mini Color nail polish.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded font-['Archivo'] text-sm uppercase tracking-wider hover:bg-gray-200 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </div>
  );
}

/** @typedef {import('./+types/video.brand-story').Route} Route */
