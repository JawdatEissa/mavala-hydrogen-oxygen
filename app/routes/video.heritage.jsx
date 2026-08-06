import {ABOUT_AND_BRAND_HERO_VIDEO_URL} from '~/config/hero-video-urls';
import {
  PROD_ORIGIN,
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
} from '~/lib/seo';
import {Link} from 'react-router';

/** @type {Route.MetaFunction} */
export const meta = () => {
  const thumbnailUrl = `${PROD_ORIGIN}/MAVALA_GROUP.jpg`;
  return [
    ...seoBuildMeta({
      title: 'MAVALA Switzerland Heritage | Independent Swiss Beauty Laboratory Since 1959',
      description:
        'MAVALA Switzerland reinvents itself in Canada. Watch the story of the independent Geneva laboratory founded in 1959 by Madeleine Van Landeghem. Swiss nail care, hand care and eye beauty crafted with care, patience and naturalness. Cruelty-free, vegan-friendly, now available across Canada.',
      url: `${PROD_ORIGIN}/video/heritage`,
      ogImage: thumbnailUrl,
      ogType: 'video.other',
    }),
    {property: 'og:video', content: ABOUT_AND_BRAND_HERO_VIDEO_URL},
    {property: 'og:video:type', content: 'video/mp4'},
    {'script:ld+json': seoBreadcrumbJsonLd([
      {name: 'Home', url: '/'},
      {name: 'The Brand', url: '/the-brand'},
      {name: 'Heritage Video', url: '/video/heritage'},
    ])},
    {'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'MAVALA Switzerland Heritage | Independent Swiss Beauty Laboratory Since 1959',
      description:
        'MAVALA Switzerland reinvents itself in Canada. Explore the story of the independent Geneva laboratory founded in 1959 by Madeleine Van Landeghem. Swiss nail care, hand care and eye beauty crafted with care, patience and naturalness. Cruelty-free, vegan-friendly formulas, available across Canada through Vanir Merchants.',
      thumbnailUrl,
      uploadDate: '2025-01-01',
      contentUrl: ABOUT_AND_BRAND_HERO_VIDEO_URL,
      embedUrl: ABOUT_AND_BRAND_HERO_VIDEO_URL,
      publisher: {
        '@type': 'Organization',
        name: 'MAVALA Switzerland',
        url: PROD_ORIGIN,
      },
    }},
  ];
};

export default function HeritageVideo() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-5xl mx-auto px-4 pt-8 pb-12">
        <nav className="mb-6">
          <Link
            to="/the-brand"
            className="text-gray-400 hover:text-white text-sm font-['Archivo'] transition-colors"
          >
            &larr; Back to The Brand
          </Link>
        </nav>

        <h1 className="font-['Archivo'] text-2xl md:text-4xl text-white font-light mb-2">
          MAVALA Switzerland Heritage
        </h1>
        <p className="font-['Archivo'] text-lg md:text-xl text-gray-300 font-light mb-8">
          Independent Swiss Beauty Laboratory Since 1959
        </p>

        <div className="relative w-full overflow-hidden rounded-lg" style={{paddingBottom: '56.25%'}}>
          <video
            src={ABOUT_AND_BRAND_HERO_VIDEO_URL}
            className="absolute inset-0 w-full h-full object-cover"
            controls
            autoPlay
            muted
            playsInline
            preload="auto"
            title="MAVALA Switzerland heritage — independent Geneva laboratory since 1959"
          />
        </div>

        <div className="mt-8 max-w-3xl">
          <p className="font-['Archivo'] text-gray-300 text-base leading-relaxed mb-4">
            MAVALA was founded in Switzerland in 1959 by Madeleine Van Landeghem.
            From the iconic Scientifique nail hardener to today's prostaglandin-free
            lash and brow serums, every product is developed and manufactured in
            the brand's Geneva laboratory.
          </p>
          <p className="font-['Archivo'] text-gray-300 text-base leading-relaxed mb-8">
            Cruelty-free, with a growing range of vegan-friendly formulas, MAVALA
            is trusted in over 100 countries. In Canada, MAVALA is proudly
            distributed by Vanir Merchants Incorporated.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/the-brand"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded font-['Archivo'] text-sm uppercase tracking-wider hover:bg-gray-200 transition-colors"
            >
              Explore The Brand
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 border border-gray-500 text-gray-300 px-6 py-3 rounded font-['Archivo'] text-sm uppercase tracking-wider hover:border-white hover:text-white transition-colors"
            >
              About MAVALA Canada
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/** @typedef {import('./+types/video.heritage').Route} Route */
