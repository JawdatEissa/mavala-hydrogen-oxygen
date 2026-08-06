import {Link, useLoaderData, useLocation} from 'react-router';
import {useState, useRef, useEffect} from 'react';
import brandPage from '~/data/brand-page.json';
import brandPageFr from '~/data/brand-page-fr.json';
import {ABOUT_AND_BRAND_HERO_VIDEO_URL} from '~/config/hero-video-urls';
import {PROD_ORIGIN, buildMeta} from '~/lib/seo';
import {useT, useLocalePath} from '~/lib/useLocale';

/** @type {Route.MetaFunction} */
export const meta = () => {
  const thumbnailUrl = `${PROD_ORIGIN}/MAVALA_GROUP.jpg`;
  return [
    ...buildMeta({
      title: 'Mavala Canada — The Brand | Swiss Beauty Heritage Since 1959',
      description:
        'Discover the Mavala Canada story: MAVALA Switzerland\u2019s heritage, mission and commitment to excellence since 1959. Independent Geneva laboratory, cruelty-free, available across Canada.',
      url: `${PROD_ORIGIN}/the-brand`,
      enUrl: `${PROD_ORIGIN}/the-brand`,
      frUrl: `${PROD_ORIGIN}/fr-ca/the-brand`,
      ogImage: thumbnailUrl,
    }),
    {'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: 'MAVALA Switzerland Canada | The Brand Story, Heritage & Swiss Beauty Philosophy',
      description: 'MAVALA Switzerland reinvents itself in Canada. Explore the story of the independent Geneva laboratory founded in 1959 by Madeleine Van Landeghem. Swiss nail care, hand care and eye beauty crafted with care, patience, and naturalness. Cruelty-free, vegan-friendly, available in Canada.',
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

export async function loader({request}) {
  const isFr = new URL(request.url).pathname.startsWith('/fr-ca');
  const pageData = isFr ? brandPageFr : brandPage;

  return {
    brandData: {
      ...pageData,
      video_url: ABOUT_AND_BRAND_HERO_VIDEO_URL,
    },
  };
}

/** Fixed header clearance + extra nudge when landing on #products (e.g. homepage Discover). */
const PRODUCTS_HASH_HEADER_OFFSET = 90;
const PRODUCTS_HASH_EXTRA_SCROLL = 90;

function useScrollOnMount() {
  const location = useLocation();

  useEffect(() => {
    let cancelled = false;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    let timeoutId;

    if (location.hash === '#products') {
      let attempts = 0;
      const maxAttempts = 20;

      const tryScroll = () => {
        if (cancelled) return;

        const productsSection = document.getElementById('products');
        if (productsSection) {
          timeoutId = setTimeout(() => {
            if (!cancelled) {
              const top =
                productsSection.getBoundingClientRect().top +
                window.scrollY -
                PRODUCTS_HASH_HEADER_OFFSET +
                PRODUCTS_HASH_EXTRA_SCROLL;
              window.scrollTo({top, behavior: 'smooth'});
            }
          }, 100);
        } else if (attempts < maxAttempts) {
          attempts++;
          timeoutId = setTimeout(tryScroll, 100);
        }
      };

      timeoutId = setTimeout(tryScroll, 100);
    } else {
      window.scrollTo({top: 0, behavior: 'instant'});
    }

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [location.hash, location.key]);
}

/** @param {{timeline: Array<Record<string, unknown>>}} props */
function TimelineSection({timeline}) {
  const t = useT();
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef(null);

  const maxSlide = Math.max(0, timeline.length - 3);

  const nextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, maxSlide));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="mb-12">
      <div className="hidden lg:block -mx-4 md:-mx-8 lg:-mx-12">
        <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] group">
          <button
            type="button"
            onClick={prevSlide}
            className="absolute left-32 top-[280px] w-12 h-12 rounded-full bg-[#272724] text-white flex items-center justify-center hover:bg-black transition-all z-10 opacity-0 group-hover:opacity-100"
            aria-label={t('Previous', 'Précédent')}
          >
            <svg width="11" height="20" viewBox="0 0 11 20" fill="none">
              <path
                d="M10.617 0.924C10.888 1.195 10.888 1.635 10.617 1.906L1.802 10.279L10.617 19.535C10.888 19.807 10.888 20.246 10.617 20.518C10.346 20.789 9.906 20.789 9.635 20.518L0.566 11.449C0.164 11.047 0.164 10.395 0.566 9.993L9.635 0.924C9.906 0.653 10.346 0.653 10.617 0.924Z"
                fill="currentColor"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={nextSlide}
            className="absolute right-32 top-[280px] w-12 h-12 rounded-full bg-[#272724] text-white flex items-center justify-center hover:bg-black transition-all z-10 opacity-0 group-hover:opacity-100"
            aria-label={t('Next', 'Suivant')}
          >
            <svg width="11" height="20" viewBox="0 0 11 20" fill="none">
              <path
                d="M0.383 0.924C0.112 1.195 0.112 1.635 0.383 1.906L9.198 10.279L0.383 19.535C0.112 19.807 0.112 20.246 0.383 20.518C0.654 20.789 1.094 20.789 1.365 20.518L10.434 11.449C10.836 11.047 10.836 10.395 10.434 9.993L1.365 0.924C1.094 0.653 0.654 0.653 0.383 0.924Z"
                fill="currentColor"
              />
            </svg>
          </button>

          <div className="overflow-hidden bg-white w-full" ref={carouselRef}>
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{transform: `translateX(-${currentSlide * 744}px)`}}
            >
              {timeline.map((item, idx) => {
                const hasImage =
                  item.image &&
                  typeof item.image === 'string' &&
                  item.image.startsWith('http');

                return (
                  <div
                    key={idx}
                    className={`flex-shrink-0 py-8 pl-4 ${
                      hasImage ? 'w-[744px]' : 'w-[480px]'
                    }`}
                  >
                    <div className="flex gap-6">
                      {hasImage ? (
                        <div className="w-[360px] flex-shrink-0">
                          <div
                            className="relative w-full overflow-hidden"
                            style={{aspectRatio: '3 / 4'}}
                          >
                            <img
                              src={item.image}
                              alt={String(item.event)}
                              className="w-full h-full object-cover"
                              loading="lazy"
                              onError={(e) => {
                                const target = e.target;
                                if (
                                  target instanceof HTMLImageElement &&
                                  target.parentElement
                                ) {
                                  target.parentElement.style.background =
                                    '#f0f0f0';
                                  target.style.display = 'none';
                                }
                              }}
                            />
                          </div>
                        </div>
                      ) : null}

                      <div
                        className={`flex-1 pt-3 pr-4 ${
                          hasImage ? 'max-w-[336px]' : 'max-w-[456px]'
                        }`}
                      >
                        <span className="block text-[62px] leading-[1] font-light text-[#272724] mb-4">
                          {item.year}
                        </span>
                        <p className="the-brand-copy text-[20px] font-semibold text-[#272724] mb-3 leading-snug">
                          {item.event}
                        </p>
                        <p className="the-brand-copy text-[19px] font-light text-[#4a4a4a] leading-[1.55]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        <div className="relative border-r-2 border-gray-200 pl-6">
          {timeline.map((item, idx) => (
            <TimelineAccordionItem key={idx} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductRangeCarousel() {
  const t = useT();
  const lp = useLocalePath();
  const scrollContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const products = [
    {
      image: '/discover-nail-care.avif',
      label: t('Nail Care', 'Soins des ongles'),
      to: lp('/nail-care'),
    },
    {
      image: '/discover-nail-polish.webp',
      label: t('Nail Polish', 'Vernis à ongles'),
      to: lp('/color'),
    },
    {
      image: '/discover-eye-beauty.avif',
      label: t('Eye Beauty', 'Beauté des yeux'),
      to: lp('/eye-beauty'),
    },
    {
      image: '/discover-face-lips.avif',
      label: t('Face and Lips', 'Visage et lèvres'),
      to: lp('/face-lips'),
    },
    {
      image: '/discover-hand-care.webp',
      label: t('Hand Care', 'Soins des mains'),
      to: lp('/hand-care'),
    },
    {
      image: '/discover-foot-care.avif',
      label: t('Foot Care', 'Soins des pieds'),
      to: lp('/foot-care'),
    },
  ];

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeftVal = container.scrollLeft;
      const epsilon = 2;
      setCanScrollLeft(scrollLeftVal > epsilon);
      setCanScrollRight(
        scrollLeftVal + container.clientWidth <
          container.scrollWidth - epsilon,
      );
    };

    container.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);

    requestAnimationFrame(handleScroll);

    return () => {
      container.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollLeftBtn = () => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollBy({left: -400, behavior: 'smooth'});
    }
  };

  const scrollRightBtn = () => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollBy({left: 400, behavior: 'smooth'});
    }
  };

  return (
    <section
      id="products"
      className="scroll-mt-[90px] py-12 md:py-16 border-t border-gray-200"
    >
      <div className="max-w-5xl mx-auto px-4 mb-10">
        <h2 className="the-brand-section-title text-[32px] md:text-[40px] font-light text-gray-900">
          {t('Discover our range of products', 'Découvrez nos gammes')}
        </h2>
      </div>

      <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] group">
        <button
          type="button"
          onClick={scrollLeftBtn}
          className={`flex absolute left-4 md:left-8 top-1/2 -translate-y-[calc(50%+20px)] z-10 w-10 h-10 md:w-12 md:h-12 items-center justify-center rounded-full bg-[#272724] shadow-xl text-white transition-all hover:scale-110 ${
            canScrollLeft
              ? 'opacity-100 md:opacity-0 md:group-hover:opacity-100'
              : 'opacity-0 pointer-events-none'
          }`}
          aria-hidden={!canScrollLeft}
          tabIndex={canScrollLeft ? 0 : -1}
          aria-label={t('Scroll left', 'Défiler vers la gauche')}
        >
          <svg
            className="w-5 h-5 md:w-6 md:h-6"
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
          onClick={scrollRightBtn}
          className={`flex absolute right-4 md:right-8 top-1/2 -translate-y-[calc(50%+20px)] z-10 w-10 h-10 md:w-12 md:h-12 items-center justify-center rounded-full bg-[#272724] shadow-xl text-white transition-all hover:scale-110 ${
            canScrollRight
              ? 'opacity-100 md:opacity-0 md:group-hover:opacity-100'
              : 'opacity-0 pointer-events-none'
          }`}
          aria-hidden={!canScrollRight}
          tabIndex={canScrollRight ? 0 : -1}
          aria-label={t('Scroll right', 'Défiler vers la droite')}
        >
          <svg
            className="w-5 h-5 md:w-6 md:h-6"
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
          className="overflow-x-auto scrollbar-hide scroll-smooth"
          style={{WebkitOverflowScrolling: 'touch'}}
        >
          <div className="flex gap-2 pl-4 pr-4 lg:pl-[calc((100vw-64rem)/2*0.55+1rem)] md:pr-8">
            {products.map((product) => (
              <Link
                key={product.to}
                to={product.to}
                className="flex-shrink-0 group/card"
                prefetch="intent"
              >
                <div className="w-[66.66vw] md:w-[37.5vw] 2xl:w-[36.625rem] overflow-hidden rounded-[3px]">
                  <div
                    className="relative w-full overflow-hidden rounded-[3px]"
                    style={{aspectRatio: '1 / 1'}}
                  >
                    <img
                      src={product.image}
                      alt={product.label}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-105 rounded-[3px]"
                      loading="lazy"
                    />
                  </div>
                </div>
                <p className="the-brand-copy mt-3 text-[15px] md:text-[17px] font-normal text-[#272724] tracking-[0.2px]">
                  {product.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** @param {{item: Record<string, unknown>}} props */
function TimelineAccordionItem({item}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative mb-8 last:mb-0">
      <div className="absolute -right-[9px] top-2 w-4 h-4 bg-[#9e1b32] rounded-full border-4 border-white" />

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left group"
        aria-expanded={isOpen}
      >
        <div className="flex items-center justify-between gap-4 mb-2">
          <div>
            <p className="the-brand-copy text-3xl font-light text-gray-900">
              {item.year}
            </p>
            <h3 className="the-brand-subheading text-lg font-semibold text-gray-900 mt-1">
              {item.event}
            </h3>
          </div>
          <div
            className={`flex-shrink-0 w-6 h-6 text-gray-600 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          >
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              className="w-full h-full"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </button>

      {isOpen ? (
        <div className="mt-4 space-y-4 animate-fadeIn">
          <div className="relative flex items-center justify-center">
            <img
              src={item.image}
              alt={String(item.event)}
              className="max-w-full h-auto object-contain"
              loading="lazy"
              onError={(e) => {
                const target = e.target;
                if (
                  target instanceof HTMLImageElement &&
                  target.parentElement
                ) {
                  target.style.display = 'none';
                  target.parentElement.innerHTML = `
                  <div class="text-center p-4">
                    <div class="text-4xl font-light text-[#9e1b32]">${item.year}</div>
                  </div>
                `;
                }
              }}
            />
          </div>
          <p className="the-brand-copy text-base text-gray-700 leading-relaxed">
            {item.description}
          </p>
        </div>
      ) : null}
    </div>
  );
}

export default function TheBrandPage() {
  const {brandData} = useLoaderData();
  const t = useT();

  useScrollOnMount();

  const s0 = brandData.sections?.[0];
  const s1 = brandData.sections?.[1];
  const s2 = brandData.sections?.[2];
  const s3 = brandData.sections?.[3];

  return (
    <div className="min-h-screen pt-[14px] md:pt-[22px] font-['Archivo'] bg-white">
      <section className="max-w-5xl mx-auto px-4 pt-8 md:pt-12 pb-4 md:pb-6 text-center">
        <h1 className="the-brand-hero-title text-3xl md:text-4xl lg:text-5xl font-light leading-tight text-gray-900 mb-8 md:mb-10">
          {brandData.hero_title}
        </h1>

        {brandData.video_url ? (
          <div className="max-w-4xl mx-auto w-full">
            <div
              className="relative w-full overflow-hidden"
              style={{paddingBottom: '56.25%'}}
            >
              <video
                src={brandData.video_url}
                className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
                autoPlay
                muted
                loop
                playsInline
                title={t(
                  'MAVALA Switzerland Canada brand story and Swiss beauty heritage since 1959',
                  'Histoire de la marque MAVALA Suisse Canada et héritage beauté suisse depuis 1959',
                )}
              >
                {t(
                  'Your browser does not support the video tag.',
                  'Votre navigateur ne prend pas en charge la balise vidéo.',
                )}
              </video>
            </div>
          </div>
        ) : null}
      </section>

      {s0 ? (
        <section className="pt-8 md:pt-10 pb-12 md:pb-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="the-brand-section-title text-3xl md:text-4xl font-light text-gray-900 mb-6">
              {s0.title}
            </h2>
            {s0.subtitle ? (
              <p className="the-brand-copy text-lg md:text-xl font-semibold text-gray-900 mb-8 leading-relaxed">
                {s0.subtitle}
              </p>
            ) : null}
            <div className="space-y-6">
              {Array.isArray(s0.content)
                ? s0.content.map((item, idx) => (
                    <p
                      key={idx}
                      className="the-brand-copy text-base md:text-lg text-gray-700 leading-relaxed"
                    >
                      {item.text}
                    </p>
                  ))
                : null}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 items-start">
              <div className="w-full">
                <img
                  src="/brand-mission-1.jpg"
                  alt={t('Hand with red nail polish', 'Main avec vernis rouge')}
                  className="w-full h-auto"
                  style={{maxWidth: '100%', display: 'block'}}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="1200"
                />
              </div>
              <div className="w-full">
                <img
                  src="/brand-mission-2.jpg"
                  alt={t(
                    'Woman applying lip product',
                    'Femme appliquant un produit pour les lèvres',
                  )}
                  className="w-full h-auto"
                  style={{maxWidth: '100%', display: 'block'}}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="1200"
                />
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {s1 ? (
        <section className="py-12 md:py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="the-brand-section-title text-3xl md:text-4xl font-light text-gray-900 mb-8">
              {s1.title}
            </h2>
            <div className="space-y-6">
              {Array.isArray(s1.content)
                ? s1.content.map((item, idx) => {
                    if (item.type === 'paragraph') {
                      return (
                        <p
                          key={idx}
                          className="the-brand-copy text-base md:text-lg text-gray-700 leading-relaxed"
                        >
                          {item.text}
                        </p>
                      );
                    }
                    if (item.type === 'bold') {
                      return (
                        <p
                          key={idx}
                          className="the-brand-copy text-base md:text-lg font-bold text-gray-900 mt-4"
                        >
                          {item.text}
                        </p>
                      );
                    }
                    if (item.type === 'note') {
                      return (
                        <p
                          key={idx}
                          className="the-brand-copy text-sm md:text-base italic text-gray-600"
                        >
                          {item.text}
                        </p>
                      );
                    }
                    return null;
                  })
                : null}
            </div>
          </div>
        </section>
      ) : null}

      <ProductRangeCarousel />

      {s2 ? (
        <section className="py-12 md:py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="the-brand-section-title text-3xl md:text-4xl font-light text-gray-900 mb-12">
              {s2.title}
            </h2>

            {Array.isArray(s2.subsections)
              ? s2.subsections.map((subsection, subIdx) => (
                  <div key={subIdx} className="mb-12 last:mb-0">
                    <h3 className="the-brand-subheading text-2xl md:text-3xl font-light text-gray-900 mb-6">
                      {subsection.title}
                    </h3>
                    <div className="space-y-6">
                      {Array.isArray(subsection.content)
                        ? subsection.content.map((item, idx) => {
                            const isEducation = subsection.id === 'education';

                            const contentElement = (() => {
                              if (item.type === 'paragraph') {
                                return (
                                  <p
                                    key={idx}
                                    className="the-brand-copy text-base md:text-lg text-gray-700 leading-relaxed"
                                  >
                                    {item.text}
                                  </p>
                                );
                              }
                              if (item.type === 'bullets') {
                                return (
                                  <ul key={idx} className="space-y-3 ml-6">
                                    {item.items.map((bullet, bIdx) => (
                                      <li
                                        key={bIdx}
                                        className="the-brand-copy text-base md:text-lg text-gray-700 leading-relaxed list-disc"
                                      >
                                        {bullet}
                                      </li>
                                    ))}
                                  </ul>
                                );
                              }
                              if (item.type === 'bold') {
                                return (
                                  <p
                                    key={idx}
                                    className="the-brand-copy text-base md:text-lg font-bold text-gray-900 mt-4"
                                  >
                                    {item.text}
                                  </p>
                                );
                              }
                              return null;
                            })();

                            if (isEducation && idx === 0) {
                              return (
                                <div key={idx}>
                                  {contentElement}
                                  <div className="my-8">
                                    <img
                                      src="https://cdn.sanity.io/images/m6hh3qbl/production/45cf1f08b14ac1a024755f87665c0df4a2e4d56e-1500x1060.jpg?w=1200&h=848&fit=crop&crop=center&auto=format"
                                      alt={t(
                                        'MAVALA education and training - London school 1969',
                                        'Formation et éducation MAVALA — école de Londres, 1969',
                                      )}
                                      className="w-full h-auto"
                                      loading="lazy"
                                      style={{aspectRatio: '1500 / 1060'}}
                                    />
                                  </div>
                                </div>
                              );
                            }

                            return contentElement;
                          })
                        : null}
                    </div>
                  </div>
                ))
              : null}
          </div>
        </section>
      ) : null}

      {s3 ? (
        <section className="py-12 md:py-16 border-t border-gray-200">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="the-brand-section-title text-3xl md:text-4xl font-light text-gray-900 mb-8">
              {s3.title}
            </h2>

            {s3.quote ? (
              <div className="mb-12 p-6 md:p-8 border-l-4 border-[#9e1b32]">
                <p className="the-brand-copy text-lg md:text-xl text-gray-700 italic leading-relaxed mb-4">
                  &quot;{s3.quote.text}&quot;
                </p>
                <p className="the-brand-copy text-base text-gray-900 font-semibold">
                  — {s3.quote.author}
                </p>
              </div>
            ) : null}

            {s3.timeline ? (
              <TimelineSection timeline={s3.timeline} />
            ) : null}

            {s3.facts ? (
              <div>
                <h3 className="the-brand-subheading text-2xl font-light text-gray-900 mb-6">
                  {t('Did you know?', 'Le saviez-vous ?')}
                </h3>
                <div className="space-y-6">
                  {s3.facts.map((fact, idx) => (
                    <div
                      key={idx}
                      className="p-6 border border-gray-200 rounded-lg"
                    >
                      <p className="the-brand-copy text-base font-semibold text-gray-900 mb-2">
                        {fact.question}
                      </p>
                      <p className="the-brand-copy text-base text-gray-700">
                        {fact.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="py-12 md:py-16 bg-[#f6f3ef]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="the-brand-section-title text-2xl md:text-3xl font-light text-gray-900 mb-4">
            {t('Learn More About Mavala', 'En savoir plus sur MAVALA')}
          </h2>
          <p className="the-brand-copy text-base md:text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            {t(
              'Discover more about our philosophy, product categories, and Mavala Canada.',
              'Découvrez notre philosophie, nos catégories de produits et MAVALA Canada.',
            )}
          </p>
          <Link
            to="/about"
            className="inline-block px-8 py-4 border-2 border-[#ae1932] bg-[#ae1932] text-white font-['Archivo'] text-[14px] font-normal uppercase tracking-[1px] hover:bg-transparent hover:text-[#ae1932] transition-colors duration-150"
            prefetch="intent"
          >
            {t('Visit About Us →', 'Découvrir À propos →')}
          </Link>
        </div>
      </section>
    </div>
  );
}

/** @typedef {import('./+types/the-brand').Route} Route */
