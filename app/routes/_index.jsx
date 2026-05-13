import {Link, useLoaderData, useLocation} from 'react-router';
import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {BestsellerCard} from '~/components/BestsellerCard';
import {HeroVideo} from '~/components/HeroVideo';
import {LANDING_HERO_VIDEO_URL} from '~/config/hero-video-urls';
import {loadHomeBestsellersData} from '~/lib/home-bestsellers.server';
import {originFor} from '~/lib/seo';

/**
 * @type {Route.MetaFunction}
 */
export const meta = ({data}) => {
  const origin = data?.seoOrigin || 'https://mavala.ca';
  const title = 'Mavala Canada | Swiss Nail Care, Nail Polish & Eye Beauty Since 1959';
  const description = 'Shop Mavala in Canada: Swiss-made nail hardeners, nutritive nail creams, prostaglandin-free lash and brow serums, and 100+ nail polish shades. Family-run since 1959. Free shipping over $75.';
  const thumbnailUrl = `${origin}/brand-mission-1.jpg`;

  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:type', content: 'website'},
    {property: 'og:video', content: LANDING_HERO_VIDEO_URL},
    {property: 'og:video:type', content: 'video/mp4'},
    {property: 'og:image', content: thumbnailUrl},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:image', content: thumbnailUrl},
    {'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'MAVALA Switzerland Canada | Swiss Nail Care, Hand Care & Eye Beauty Since 1959',
      description: 'MAVALA Switzerland reinvents itself in Canada. Discover Swiss-made nail care, nail polish, hand care and eye beauty products crafted with care, patience, and naturalness in Geneva since 1959. Shop Mavala Canada for nail hardeners, nutritive creams, prostaglandin-free lash serums and over 100 Mini Color shades.',
      thumbnailUrl,
      uploadDate: '2025-01-01',
      contentUrl: LANDING_HERO_VIDEO_URL,
      embedUrl: LANDING_HERO_VIDEO_URL,
      publisher: {
        '@type': 'Organization',
        name: 'MAVALA Switzerland',
        url: origin,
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

  const blogPosts = [
    {
      title: 'The Power Of Pink Campaign… let’s join forces',
      date: 'OCT 21, 2025',
      image: '/blog-power-of-pink.jpg',
      to: '/blog/power-of-pink',
    },
    {
      title: 'Breaking Up with Synthetic Nails!',
      date: 'OCT 3, 2025',
      image: '/blog-breaking-up-with-synthetics.jpg',
      to: '/blog/breaking-up-with-synthetic-nails',
    },
    {
      title: 'The Art of Polka Dot Nails',
      date: 'SEP 25, 2025',
      image: '/blog-polka-dots.jpg',
      to: '/blog/polka-dot-nails',
    },
    {
      title: 'New season nail trends',
      date: 'AUG 19, 2025',
      image: '/blog-nail-trends.jpg',
      to: '/blog/nail-trends',
    },
    {
      title: 'Old-school beauty rules',
      date: 'AUG 7, 2025',
      image: '/blog-beauty-myths.jpg',
      to: '/blog/beauty-myths',
    },
    {
      title: 'More than a manicure, it’s a moment for me',
      date: 'JUL 3, 2025',
      image: '/blog-manicure-for-me.jpg',
      to: '/blog/a-manicure-for-me',
    },
  ];

  return (
    <div>
      <HeroVideo src={LANDING_HERO_VIDEO_URL} />

      <section className="mt-8 md:mt-0 py-10 md:py-20 text-center bg-white px-6">
        <div className="mx-auto max-w-4xl">
          <h1
            className="home-hero-tagline font-['Archivo'] text-[30px] md:text-[34px] font-semibold text-[rgb(174,25,50)] uppercase text-center tracking-[2px] leading-[36px] md:leading-[40px]"
          >
            YOUR CARE. YOUR STYLE. SINCE 1959.
          </h1>
          <h2 className="font-['Archivo'] text-[16px] md:text-[18px] font-normal text-[#5c666f] text-center tracking-[0.5px] leading-[22px] md:leading-[26px] mt-[16px] mb-0">
            Swiss Nail Care, Lash Care and Hand Care, Made in Geneva
          </h2>
          <p className="home-hero-copy home-hero-mission font-['Archivo'] text-[#1C1C1C] text-[17px] md:text-[19px] font-normal tracking-[0.2px] leading-[24px] md:leading-[27px] text-center mt-[24px] mb-0 mx-[20px]">
            Our Mission: We continually contribute to the fulfilment of both
            beauty and wellbeing by crafting exceptional Swiss products.
          </p>
          <p className="home-hero-copy home-hero-label block font-['Archivo'] text-[17px] md:text-[19px] font-semibold uppercase tracking-[1px] leading-[21px] md:leading-[23px] text-[rgb(92,102,111)] text-center mt-[24px] mb-0">
            NEW PRODUCTS
          </p>
        </div>
      </section>

      <section className="mt-4 md:-mt-12 pb-8 md:pb-12 bg-white">
        <div className="mx-auto px-4 md:px-8 lg:px-12 max-w-[1800px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
            <div className="flex flex-col items-center">
              <div
                className="w-full relative"
                style={{aspectRatio: '1080/720'}}
              >
                <img
                  src="/Mavadry-Banner.png"
                  alt="Mavadry Spray - Dry your polish in seconds"
                  className="absolute top-0 left-0 w-full h-full object-cover"
                />
              </div>
              <Link
                to="/products/mavadry-spray"
                className="inline-block mt-6 px-[32px] py-[16px] border-solid border-2 border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[14px] font-light uppercase tracking-[1.01px] hover:bg-[#ae1932] hover:text-white transition-colors duration-100 ease-linear"
              >
                VIEW MAVADRY SPRAY
              </Link>
            </div>

            <div className="flex flex-col items-center">
              <div
                className="w-full relative"
                style={{aspectRatio: '1080/720'}}
              >
                <img
                  src="/Double-Brow_Card_Banner.png"
                  alt="Double-Brow Eyebrow Serum"
                  className="absolute top-0 left-0 w-full h-full object-cover"
                />
              </div>
              <Link
                to="/products/double-brow"
                className="inline-block mt-6 px-[32px] py-[16px] border-solid border-2 border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[14px] font-light uppercase tracking-[1.01px] hover:bg-[#ae1932] hover:text-white transition-colors duration-100 ease-linear"
              >
                VIEW DOUBLE-BROW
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
            BEST SELLERS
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
            SHOP BY CATEGORY
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-[7px]">
            <Link
              to="/nail-care"
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-nail-care.png"
                alt="Nail Care"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <Link
              to="/color"
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-nail-polish.png"
                alt="Nail Polish"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <Link
              to="/eye-beauty"
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-eye-beauty.png"
                alt="Eye Beauty"
                className="w-full h-full object-cover origin-center scale-[1.05] -translate-y-2 md:scale-[1.12] md:-translate-y-8 transition-transform duration-500 group-hover:scale-110 md:group-hover:scale-[1.18]"
              />
            </Link>

            <Link
              to="/face-lips"
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-face-lips.png"
                alt="Face & Lips"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <Link
              to="/hand-care"
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-hand-care.png"
                alt="Hand Care"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <Link
              to="/foot-care"
              className="relative aspect-square overflow-hidden group"
            >
              <img
                src="/shop-foot-care.png"
                alt="Foot Care"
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
            OUR LATEST BLOG POSTS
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
              to="/blog"
              className="inline-block px-8 py-3 border-solid border-2 border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-xs font-normal uppercase tracking-widest hover:bg-[#ae1932] hover:text-white transition-colors duration-150"
              prefetch="intent"
            >
              VISIT THE BLOG
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/** @typedef {import('./+types/_index').Route} Route */
