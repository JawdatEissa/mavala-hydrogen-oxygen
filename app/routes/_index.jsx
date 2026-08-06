import {Link, useLoaderData, useLocation} from 'react-router';
import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {BestsellerCard} from '~/components/BestsellerCard';
import {HeroVideo} from '~/components/HeroVideo';
import {
  LANDING_HERO_MOBILE_VIDEO_URL,
  LANDING_HERO_VIDEO_URL,
} from '~/config/hero-video-urls';
import {loadHomeBestsellersData} from '~/lib/home-bestsellers.server';
import {originFor, buildMeta, frUrlFor} from '~/lib/seo';
import blogData from '~/data/blogs.json';
import {
  BLOG_TRANSLATIONS,
  HOMEPAGE_BLOG_IMAGES,
  HOMEPAGE_BLOG_SLUGS,
} from '~/data/blog-translations';
import {blogPostPath} from '~/lib/blog-i18n';
import {useT, useLocalePath, useLocale} from '~/lib/useLocale';

/**
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  const origin = data?.seoOrigin || 'https://mavala.ca';
  const title = 'MAVALA | Official Swiss Nail Care Store in Canada | Since 1959';
  const description = 'MAVALA Canada — the official Canadian store for MAVALA Switzerland. Shop Swiss-made nail hardeners, nutritive nail creams, 100+ Mini Color nail polish shades, and prostaglandin-free lash serums. Family-run Geneva laboratory since 1959. Free shipping on orders $74.99 and above.';
  const thumbnailUrl = `${origin}/brand-mission-1.jpg`;
  const frUrl = `${origin}${frUrlFor('/')}`;

  return [
    ...buildMeta({
      title,
      description,
      url: origin,
      enUrl: origin,
      frUrl,
      ogImage: thumbnailUrl,
    }),
    {property: 'og:video', content: LANDING_HERO_VIDEO_URL},
    {property: 'og:video:type', content: 'video/mp4'},
    {'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'MAVALA | Official Swiss Nail Care Store in Canada | Since 1959',
      description: 'MAVALA Canada — the official Canadian store for MAVALA Switzerland. Swiss-made nail care, nail polish, hand care and eye beauty products crafted with care, patience, and naturalness in Geneva since 1959. Shop Mavala Canada for nail hardeners, nutritive creams, prostaglandin-free lash serums and over 100 Mini Color shades.',
      thumbnailUrl,
      uploadDate: '2025-01-01',
      contentUrl: LANDING_HERO_VIDEO_URL,
      embedUrl: LANDING_HERO_VIDEO_URL,
      publisher: {
        '@type': 'Organization',
        name: 'MAVALA',
        url: origin,
        '@id': `${origin}/#organization`,
      },
    }},
  ];
};

/**
 * Live Shopify prices for homepage bestsellers (same cheapest-variant logic as default PDP).
 * @param {Route.LoaderArgs} args
 */
export async function loader(args) {
  const bestSellers = await loadHomeBestsellersData({
    storefront: args.context.storefront,
    request: args.request,
  });
  return {bestSellers, seoOrigin: originFor(args.request)};
}

export default function Homepage() {
  const {bestSellers} = useLoaderData();
  const location = useLocation();
  const t = useT();
  const lp = useLocalePath();
  const lang = useLocale();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const scrollContainerRef = useRef(null);

  const totalProducts = bestSellers.length;

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const itemWidth = container.scrollWidth / totalProducts;
      const index = Math.round(scrollLeft / itemWidth);
      setCurrentSlide(index);
      const epsilon = 2;
      setCanScrollLeft(scrollLeft > epsilon);
      setCanScrollRight(
        scrollLeft + container.clientWidth < container.scrollWidth - epsilon,
      );
    };

    container.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    requestAnimationFrame(handleScroll);

    return () => {
      container.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [totalProducts]);

  // Scroll to "Shop by category" when linked from elsewhere (e.g. /where-to-buy Shop Now).
  useLayoutEffect(() => {
    if (location.hash !== '#shop-by-category') return;
    const el = document.getElementById('shop-by-category');
    if (!el) return;
    const id = requestAnimationFrame(() => {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
    return () => cancelAnimationFrame(id);
  }, [location.pathname, location.hash, location.key]);

  const blogPosts = HOMEPAGE_BLOG_SLUGS.map((slug) => {
    const enBlog = blogData.blogs.find((b) => b.slug === slug);
    const frMeta = BLOG_TRANSLATIONS[slug];
    const enTitle = enBlog?.metadata?.title ?? slug;
    return {
      title: lang === 'fr' ? frMeta?.title ?? enTitle : enTitle,
      date:
        lang === 'fr'
          ? frMeta?.date ?? enBlog?.metadata?.date ?? ''
          : enBlog?.metadata?.date ?? '',
      image: HOMEPAGE_BLOG_IMAGES[slug],
      to: blogPostPath(slug, lang),
    };
  });

  return (
    <div>
      <HeroVideo
        src={LANDING_HERO_VIDEO_URL}
        mobileSrc={LANDING_HERO_MOBILE_VIDEO_URL}
        overlay={{
          ctaLabel: t('DISCOVER', 'DÉCOUVRIR'),
          ctaTo: lp('/the-brand#products'),
        }}
      />

      <section
        id="home-intro"
        className="pt-10 pb-4 md:py-20 text-center bg-white px-6"
      >
        <div className="mx-auto max-w-4xl">
          <h1
            className="home-hero-tagline font-['Archivo'] text-[30px] md:text-[34px] font-semibold text-[rgb(174,25,50)] uppercase text-center tracking-[2px] leading-[36px] md:leading-[40px]"
          >
            MAVALA CANADA
          </h1>
          <h2 className="font-['Archivo'] text-[16px] md:text-[18px] font-normal text-[#5c666f] text-center tracking-[0.5px] leading-[22px] md:leading-[26px] mt-[16px] mb-0">
            {t(
              'Official Canadian Store for Swiss Nail Care, Hand Care & Eye Beauty',
              'Boutique officielle canadienne de soins des ongles, des mains et des yeux',
            )}
          </h2>
          <p className="home-hero-copy home-hero-mission font-['Archivo'] text-[#1C1C1C] text-[17px] md:text-[19px] font-normal tracking-[0.2px] leading-[24px] md:leading-[27px] text-center mt-[24px] mb-0 mx-[20px]">
            {t(
              'Our Mission: We continually contribute to the fulfilment of both beauty and wellbeing by crafting exceptional Swiss products.',
              'Notre mission\u00a0: Nous contribuons continuellement à la beauté et au bien-être en créant des produits suisses exceptionnels.',
            )}
          </p>
          <p className="home-hero-copy home-hero-label block font-['Archivo'] text-[17px] md:text-[19px] font-semibold uppercase tracking-[1px] leading-[21px] md:leading-[23px] text-[rgb(92,102,111)] text-center">
            {t('NEW PRODUCTS', 'NOUVEAUX PRODUITS')}
          </p>
        </div>
      </section>

      <section className="mt-0 md:-mt-12 pb-8 md:pb-12 bg-white">
        <div className="mx-auto px-4 md:px-8 lg:px-12 max-w-[1800px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            <div className="flex flex-col items-center">
              <div
                className="w-full relative"
                style={{aspectRatio: '1080/720'}}
              >
                <img
                  src="/Mavadry-Banner.png"
                  alt="Mavala Mavadry Spray — fast-drying nail polish spray available in Canada"
                  className="absolute top-0 left-0 w-full h-full object-cover"
                />
              </div>
              <Link
                to={lp('/products/mavadry-spray')}
                className="inline-block mt-6 px-[32px] py-[16px] border-solid border-2 border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[14px] font-light uppercase tracking-[1.01px] hover:bg-[#ae1932] hover:text-white transition-colors duration-100 ease-linear"
              >
                {t('VIEW MAVADRY SPRAY', 'VOIR MAVADRY SPRAY')}
              </Link>
            </div>

            <div className="flex flex-col items-center">
              <div
                className="w-full relative"
                style={{aspectRatio: '1080/720'}}
              >
                <img
                  src="/Double-Brow_Card_Banner.png"
                  alt="Mavala Double-Brow eyebrow serum — Swiss eye beauty care in Canada"
                  className="absolute top-0 left-0 w-full h-full object-cover"
                />
              </div>
              <Link
                to={lp('/products/double-brow')}
                className="inline-block mt-6 px-[32px] py-[16px] border-solid border-2 border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[14px] font-light uppercase tracking-[1.01px] hover:bg-[#ae1932] hover:text-white transition-colors duration-100 ease-linear"
              >
                {t('VIEW DOUBLE-BROW', 'VOIR DOUBLE-BROW')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-white">
        <div className="w-full">
          <h2
            className="home-bestsellers-heading font-['Archivo'] text-[15px] font-semibold uppercase tracking-[1px] leading-[18.2px] text-[rgb(92,102,111)] text-center mb-10 md:mb-14"
          >
            {t('BEST SELLERS', 'MEILLEURES VENTES')}
          </h2>

          <div className="relative group/nav rounded-2xl overflow-hidden">
            <div className="md:hidden absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="md:hidden absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                const container = scrollContainerRef.current;
                if (container) {
                  container.scrollBy({left: -300, behavior: 'smooth'});
                }
              }}
              className={`hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-black shadow-xl text-white transition-all hover:scale-110 ${
                canScrollLeft
                  ? 'opacity-0 -translate-x-2 group-hover/nav:opacity-100 group-hover/nav:translate-x-0'
                  : 'opacity-0 -translate-x-2 pointer-events-none'
              }`}
              aria-hidden={!canScrollLeft}
              tabIndex={canScrollLeft ? 0 : -1}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                const container = scrollContainerRef.current;
                if (container) {
                  container.scrollBy({left: 300, behavior: 'smooth'});
                }
              }}
              className={`hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-black shadow-xl text-white opacity-0 group-hover/nav:opacity-100 transition-all hover:scale-110 ${
                canScrollRight ? '' : 'pointer-events-none'
              }`}
              aria-hidden={!canScrollRight}
              tabIndex={canScrollRight ? 0 : -1}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            <div
              ref={scrollContainerRef}
              className="scroll-container snap-x snap-mandatory scroll-smooth overflow-x-auto bg-white scrollbar-hide"
            >
              <div
                className="flex flex-row flex-nowrap items-stretch pl-10 pr-4 md:pl-16 md:pr-6"
                style={{WebkitOverflowScrolling: 'touch', gap: '18px'}}
              >
                {bestSellers.map((p) => (
                  <div key={p.key} className="shrink-0">
                    <BestsellerCard
                      to={p.to}
                      imageSrc={p.imageSrc}
                      imageAlt={p.imageAlt}
                      name={p.name}
                      category={p.category}
                      priceCompare={p.priceCompare}
                      priceCurrent={p.priceCurrent}
                      meta={p.meta}
                      imageClassName={p.imageClassName}
                      showQuickAdd={false}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex md:hidden justify-center items-center gap-2 mt-6">
              {Array.from({length: totalProducts}).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    const container = scrollContainerRef.current;
                    if (container) {
                      const itemWidth = container.scrollWidth / totalProducts;
                      container.scrollTo({
                        left: itemWidth * idx,
                        behavior: 'smooth',
                      });
                    }
                  }}
                  className={`transition-all duration-300 rounded-full ${
                    idx === currentSlide
                      ? 'w-8 h-2 bg-[#ae1932]'
                      : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to product ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="shop-by-category"
        className="scroll-mt-24 py-12 md:py-16 bg-white"
      >
        <div className="w-full">
          <h2
            className="home-shopbycategory-heading font-['Archivo'] text-[25px] font-semibold text-[rgb(174,25,50)] uppercase text-center tracking-[2px] leading-[30px] mb-10 md:mb-14 px-4"
          >
            {t('SHOP BY CATEGORY', 'MAGASINER PAR CATÉGORIE')}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-[7px]">
            <Link
              to={lp('/nail-care')}
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-nail-care.png"
                alt="Mavala nail care products — Swiss nail treatments in Canada"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <Link
              to={lp('/color')}
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-nail-polish.png"
                alt="Mavala Mini Color nail polish — 100+ Swiss nail polish shades in Canada"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <Link
              to={lp('/eye-beauty')}
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-eye-beauty.png"
                alt="Mavala eye beauty — Double-Lash serum and eye care in Canada"
                className="w-full h-full object-cover origin-center scale-[1.05] -translate-y-2 md:scale-[1.12] md:-translate-y-8 transition-transform duration-500 group-hover:scale-110 md:group-hover:scale-[1.18]"
              />
            </Link>

            <Link
              to={lp('/face-lips')}
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-face-lips.png"
                alt="Mavala face and lip care — Swiss skincare in Canada"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <Link
              to={lp('/hand-care')}
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-hand-care.png"
                alt="Mavala hand care — Swiss hand creams and treatments in Canada"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <Link
              to={lp('/foot-care')}
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-foot-care.png"
                alt="Mavala foot care — Swiss foot care products in Canada"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16 bg-white">
        <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
          <h2
            className="home-latest-blog-heading font-['Archivo'] text-[21px] md:text-[24px] font-semibold uppercase tracking-[1px] leading-tight text-[#ae1932] text-center mb-10 md:mb-14"
          >
            {t('OUR LATEST BLOG POSTS', 'NOS DERNIERS ARTICLES')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {blogPosts.map((post) => (
              <Link
                key={post.to}
                to={post.to}
                className="group flex flex-col gap-4"
                prefetch="intent"
              >
                <div className="w-full overflow-hidden">
                  <div className="aspect-[4/3] w-full">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="font-['Archivo'] text-[15px] font-semibold text-[#1c1c1c] leading-snug">
                    {post.title}
                  </p>
                  <p className="font-['Archivo'] text-[13px] font-normal tracking-[0.5px] text-[#6b6b6b] uppercase">
                    {post.date}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center mt-12 md:mt-16">
            <Link
              to={lp('/blog')}
              className="inline-block px-8 py-3 border-solid border-2 border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-xs font-normal uppercase tracking-widest hover:bg-[#ae1932] hover:text-white transition-colors duration-150"
              prefetch="intent"
            >
              {t('VISIT THE BLOG', 'VISITER LE BLOGUE')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/** @typedef {import('./+types/_index').Route} Route */
