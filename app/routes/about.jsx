import {Link} from 'react-router';
import {HeroVideo} from '~/components/HeroVideo';
import {ABOUT_AND_BRAND_HERO_VIDEO_URL} from '~/config/hero-video-urls';
import {MavalaCares} from '~/components/MavalaCares';
import {
  buildMeta as seoBuildMeta,
  breadcrumbJsonLd as seoBreadcrumbJsonLd,
  faqJsonLd as seoFaqJsonLd,
  PROD_ORIGIN,
} from '~/lib/seo';

// REVIEW BEFORE LAUNCH
const ABOUT_FAQS = [
  {
    question: 'Is MAVALA cruelty-free?',
    answer: 'Yes. MAVALA does not test any of its products on animals, anywhere in the world.',
  },
  {
    question: 'Where are MAVALA products made?',
    answer: 'MAVALA products are developed and manufactured in Switzerland, at the brand\'s laboratory in Geneva.',
  },
  {
    question: 'When was MAVALA founded?',
    answer: 'MAVALA was founded in 1959 in Geneva, Switzerland by Madeleine Van Landeghem, a beautician, together with a chemist co-formulator.',
  },
  {
    question: 'What does MAVALA specialise in?',
    answer: 'MAVALA specialises in nail care, nail colour (including the iconic 5ml Mini Color polishes), hand care, foot care, and eye/lash care. The brand follows a care-first philosophy: care, then beautify.',
  },
  {
    question: 'How many countries is MAVALA sold in?',
    answer: 'MAVALA products are sold in approximately 100 countries worldwide.',
  },
];

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => {
  const faqLd = seoFaqJsonLd(ABOUT_FAQS);
  const thumbnailUrl = `${PROD_ORIGIN}/brand-mission-2.jpg`;
  return [
    ...seoBuildMeta({
      title: 'About MAVALA Canada | Swiss Nail & Eye Care Since 1959',
      description: 'About MAVALA Canada: official Canadian store for the independent Swiss laboratory founded in 1959. Nail care, hand care and eye care made in Geneva.',
      url: 'https://mavala.ca/about',
      ogImage: thumbnailUrl,
    }),
    {'script:ld+json': seoBreadcrumbJsonLd([
      {name: 'Home', url: '/'},
      {name: 'About', url: '/about'},
    ])},
    ...(faqLd ? [{'script:ld+json': faqLd}] : []),
    {'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'About MAVALA Switzerland Canada | Independent Swiss Beauty Laboratory Since 1959',
      description: 'MAVALA Switzerland reinvents itself in Canada. Learn about the independent Geneva laboratory founded in 1959, dedicated to Swiss nail care, hand care and eye beauty. Cruelty-free, vegan-friendly formulas, available across Canada through Vanir Merchants.',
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

export default function AboutPage() {
  return (
    <div>
      <HeroVideo src={ABOUT_AND_BRAND_HERO_VIDEO_URL} />

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="about-page-title font-['Archivo'] text-[36px] md:text-[42px] font-semibold text-[#ae1932] uppercase tracking-[2px] leading-tight">
            ABOUT
          </h1>
          <h2 className="about-section-title font-['Archivo'] text-[20px] md:text-[24px] font-medium text-[#1c1c1c] mt-6 leading-relaxed">
            MAVALA is a philosophy dedicated to care and beauty.
          </h2>
          <p className="about-copy font-['Archivo'] text-[16px] md:text-[17px] text-[#5c666f] mt-6 leading-[1.7]">
            Throughout the world and for more than 60 years, the name MAVALA has
            become synonymous with quality cosmetics thanks to our specific and
            high performing care and beauty products, concentrating our efforts
            on innovation and the search for perfection. All our products are
            developed and manufactured in our scientific laboratories in Geneva
            (Switzerland), in conformity with the most rigorous quality
            standards and regulations.
          </p>
        </div>
      </section>

      <MavalaCares />

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="border-b border-gray-200 pb-8">
              <Link to="/nail-care" className="group">
                <h3 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-3 group-hover:underline">
                  Nail care and beauty
                </h3>
              </Link>
              <p className="about-copy font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                We are specialists in the care and beauty of nails, offering a
                complete range of products that respond to all nail problems,
                from uneven nail surfaces, splitting and flaking due to lack of
                hydration or nail discolouration. Thanks to our efforts to
                innovate and deliver solutions to address various nail problems,
                our product range is the most extensive in the nail care
                industry today. We also offer a vast array of over 300 nail
                colours in shades ranging from chic yet understated nudes to the
                bold and vibrant.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-8">
              <Link to="/hand-care" className="group">
                <h3 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-3 group-hover:underline">
                  Hand care and beauty
                </h3>
              </Link>
              <p className="about-copy font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                As a natural extension to our nail care and beauty line of
                products, we offer a range of specific hand care products,
                collectively referred to as the MAVALA Swiss Hand Care
                Programme, specifically formulated to care for the hands with
                active ingredients revolutionary for their use in hand
                treatments.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-8">
              <Link to="/skincare" className="group">
                <h3 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-3 group-hover:underline">
                  Skin care and beauty
                </h3>
              </Link>
              <p className="about-copy font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                After many years of research and development, we created a line
                of face care and beauty, blending our scientific expertise and a
                natural ingredient commonly found in Switzerland, the Mallow,
                which is present in all the care products of this line. In 2016,
                born from a controlled fusion between Swiss Nature and the
                science of cosmetology, SWISS SKIN SOLUTION was born,
                meticulously combining the power of Alpine botanic treasures
                with advanced dermatological active ingredients.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-8">
              <Link to="/eye-care" className="group">
                <h3 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-3 group-hover:underline">
                  Eye contour and eyelashes care
                </h3>
              </Link>
              <p className="about-copy font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                With the same enthusiasm, professionalism and savoir-faire as
                for all our other lines of products, we have been developing a
                range of beauty and care products for the eye contour and
                eyelashes since 1967, with the introduction of Double-Lash, a
                unique eyelash enhancer formulated to lengthen, cover and
                protect the lashes allowing them to become healthy, long and
                resistant.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-8">
              <Link to="/foot-care" className="group">
                <h3 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-3 group-hover:underline">
                  Foot care and beauty
                </h3>
              </Link>
              <p className="about-copy font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                With the aim of constant innovation, we have expanded our field
                of action and experience to foot care. In perfect harmony with
                our existing ranges, the foot care and beauty line is composed
                of different complementary products to provide comfort, vitality
                and freshness to feet.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-8">
              <Link to="/the-brand" className="group" prefetch="intent">
                <h3 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-3 group-hover:underline">
                  Hair and body care
                </h3>
              </Link>
              <p className="about-copy font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Body and hair have also drawn the attention of our laboratories
                which have developed a smooth shampoo and two subtle oils for
                hair and body, all blended with a south Pacific Island scent.
                (Tanoa)
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#f6f3ef]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="about-section-title font-['Archivo'] text-[28px] md:text-[32px] font-semibold text-[#ae1932] uppercase tracking-[1px] mb-8">
            Mavala&apos;s history
          </h2>
          <p className="about-copy font-['Archivo'] text-[16px] md:text-[17px] text-[#5c666f] leading-[1.8] mb-6">
            MAVALA was founded in Switzerland in 1959 by Mrs Madeleine VAN
            LANDEGHEM with the introduction of the Scientifique Nail Hardener,
            which remains one of MAVALA&apos;s best selling products.
          </p>
          <p className="about-copy font-['Archivo'] text-[16px] md:text-[17px] text-[#5c666f] leading-[1.8] mb-6">
            In 1969, we opened our first professional manicure school in London,
            and since 1994, we have been working in close collaboration with
            thirty French beauty schools, which use our products and manicure
            techniques as part of their curriculum.
          </p>
          <p className="about-copy font-['Archivo'] text-[16px] md:text-[17px] text-[#5c666f] leading-[1.8] mb-10">
            Today, MAVALA is distributed in 110 countries around the world, in
            department stores, cosmetic stores, perfumeries, pharmacies, beauty
            salons and spas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/the-brand"
              className="inline-block px-8 py-4 border-2 border-[#ae1932] bg-[#ae1932] text-white font-['Archivo'] text-[14px] font-normal uppercase tracking-[1px] hover:bg-transparent hover:text-[#ae1932] transition-colors duration-150"
              prefetch="intent"
            >
              Explore Our Brand Story →
            </Link>
            <a
              href="https://www.mavala.com"
              target="_blank"
              rel="noreferrer"
              className="inline-block px-8 py-4 border-2 border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[14px] font-normal uppercase tracking-[1px] hover:bg-[#ae1932] hover:text-white transition-colors duration-150"
            >
              Visit Mavala.com →
            </a>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="about-section-title font-['Archivo'] text-[28px] md:text-[32px] font-semibold text-[#1c1c1c] uppercase tracking-[1px] mb-8">
            MAVALA CANADA
          </h2>
          <p className="about-copy font-['Archivo'] text-[16px] md:text-[17px] text-[#5c666f] leading-[1.8] mb-10">
            Mavala Canada is operated by Vanir Merchants Incorporated,
            independent Canadian based importer and distributor of beauty and
            care products. Mavala products are imported in Canada by Vanir
            Merchants Incorporated. The mavala.ca website and online store is
            operated by Vanir Merchants Incorporated, under licence from MAVALA
            Switzerland. All Mavala products purchased from this online store
            and any of the authorised stockists listed in our store locator are
            certified genuine Mavala products. Beware of forgeries, products
            purchased from auction sites and international stores may not be
            genuine Mavala products.
          </p>
          <a
            href="https://www.vanirmerchants.com"
            target="_blank"
            rel="noreferrer"
            className="inline-block px-8 py-4 border-2 border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[14px] font-normal uppercase tracking-[1px] hover:bg-[#ae1932] hover:text-white transition-colors duration-150"
          >
            Visit VanirMerchants.com →
          </a>
        </div>
      </section>
    </div>
  );
}

/** @typedef {import('./+types/about').Route} Route */
