/**
 * Shared view for /blog/nail-growth-plan and its French twin.
 *
 * Both routes render this with a different `lang`, so the EN and FR pages can
 * never drift structurally. All copy lives in ~/data/nail-growth-plan.
 *
 * Structurally identical to StopNailBitingPlan.jsx and
 * StrengthenWeakNailsPlan.jsx on purpose — same figure component, same
 * numbered protocol, same CSS-hidden FAQ accordion. Three guide pages that
 * behave differently for no reason are three pages to maintain.
 *
 * Note on the FAQ block: the panels use CSS `hidden` rather than conditional
 * unmounting. Every answer has to be present in the server-rendered HTML for it
 * to be crawlable — an accordion that unmounts its closed panels ships an empty
 * page to Google, and the FAQPage schema then describes content that is not on
 * the page.
 */
import {Link} from 'react-router';
import {useState} from 'react';
import {BestsellerCard} from '~/components/BestsellerCard';
import {MavalaCares} from '~/components/MavalaCares';
import {formatPdpTitle} from '~/lib/pdp-copy';
import {getListingMeta} from '~/lib/product-meta';
import {
  NAIL_GROWTH_SEO,
  NAIL_GROWTH_ANSWER,
  NAIL_GROWTH_WHY,
  NAIL_GROWTH_STEPS,
  NAIL_GROWTH_BLOCKS,
  NAIL_GROWTH_LOSSES,
  NAIL_GROWTH_CHOOSE,
  NAIL_GROWTH_LIMITS,
  NAIL_GROWTH_FAQS,
  NAIL_GROWTH_META,
  NAIL_GROWTH_IMAGES,
} from '~/data/nail-growth-plan';

/**
 * In-article figure.
 *
 * `width`/`height` are always set so the browser reserves the space before the
 * file arrives — without them the text below jumps as each image loads, which
 * is a Core Web Vitals (CLS) problem as much as an irritating one.
 *
 * Renders nothing when `image` is null, so a figure can be disabled by setting
 * one key to null rather than by editing this file.
 */
function GuideFigure({image, lang, priority = false}) {
  if (!image) return null;
  return (
    <figure className="my-10">
      <img
        src={image.src}
        alt={image.alt[lang] || image.alt.en}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        // Lowercase on purpose. This project is on React 18, which does not
        // recognise the camelCase `fetchPriority` prop — it warns and drops the
        // attribute, so the hint never reaches the browser.
        fetchpriority={priority ? 'high' : 'auto'}
        className="w-full h-auto rounded-lg"
      />
      {image.caption ? (
        <figcaption className="font-['Archivo'] text-[13px] leading-relaxed text-gray-500 mt-3">
          {image.caption[lang] || image.caption.en}
        </figcaption>
      ) : null}
    </figure>
  );
}

const T = {
  en: {
    kicker: 'The nail growth plan',
    protocolHeading: 'The 6-week night routine',
    protocolIntro:
      'Eight steps, and the first one is the reason the other seven get done: this is the rare nail treatment that survives a manicure and a busy week.',
    blocksHeading: 'What to expect, a fortnight at a time',
    faqHeading: 'Questions people ask before they start',
    productHeading: 'What to use',
    productIntro:
      'Three jobs — the root, the tip, and the losses. Most people are only doing one.',
    ctaLabel: 'Shop Nailactan',
    concernLink: 'Diagnose your nail concern',
    altLang: 'Version française',
    altLangPath: '/fr-ca/blog/nail-growth-plan',
    siblingLabel: 'The other half of this problem:',
    siblingText:
      'How to strengthen weak nails — the 12-week plan for splitting and peeling',
    siblingPath: '/blog/strengthen-weak-nails-plan',
    // Describes the cover photograph. Update this whenever
    // NAIL_GROWTH_META.image changes — alt text that describes a different
    // picture is worse than none.
    coverAlt:
      'A 15 ml tube of MAVALA Nailactan nutritive nail cream standing on a side table in a softly lit living room, with a blanket and a fire behind it.',
  },
  fr: {
    kicker: 'Le plan pousse des ongles',
    protocolHeading: 'La cure du soir de 6 semaines',
    protocolIntro:
      "Huit étapes, et la première explique pourquoi les sept autres se font : c'est ce rare soin des ongles qui survit à une manucure et à une semaine chargée.",
    blocksHeading: "À quoi s'attendre, quinzaine par quinzaine",
    faqHeading: 'Les questions qu’on se pose avant de commencer',
    productHeading: 'Quoi utiliser',
    productIntro:
      "Trois métiers — la racine, le bout et les pertes. La plupart des gens n'en font qu'un.",
    ctaLabel: 'Voir le Nailactan',
    concernLink: 'Diagnostiquer votre problème d’ongles',
    altLang: 'English version',
    altLangPath: '/blog/nail-growth-plan',
    siblingLabel: "L'autre moitié du problème :",
    siblingText:
      'Ongles mous et cassants — le plan 12 semaines contre les dédoublements',
    siblingPath: '/fr-ca/blog/strengthen-weak-nails-plan',
    coverAlt:
      "Un tube de 15 ml de crème nutritive MAVALA Nailactan posé sur une table d'appoint dans un salon à la lumière douce, avec un plaid et un feu en arrière-plan.",
  },
};

function FaqItem({qa, lang, index}) {
  const [open, setOpen] = useState(index === 0);
  const question = lang === 'fr' ? qa.question_fr : qa.question;
  const answer = lang === 'fr' ? qa.answer_fr : qa.answer;
  const panelId = `nail-growth-faq-panel-${index}`;

  return (
    <div className="border-b border-gray-200">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start justify-between gap-4 text-left py-5"
      >
        <span className="font-['Archivo'] text-[15px] md:text-[16px] font-semibold text-gray-900">
          {question}
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 text-[#ae1932] text-[20px] leading-none mt-[2px]"
        >
          {open ? '−' : '+'}
        </span>
      </button>
      {/* CSS-hidden, not unmounted — the answer must be in the SSR HTML. */}
      <div id={panelId} className={open ? 'pb-5' : 'hidden'}>
        <p className="font-['Archivo'] text-[15px] leading-relaxed text-gray-700">
          {answer}
        </p>
      </div>
    </div>
  );
}

export function NailGrowthPlan({lang = 'en', products = []}) {
  const t = T[lang] || T.en;
  const seo = NAIL_GROWTH_SEO[lang] || NAIL_GROWTH_SEO.en;
  const why = NAIL_GROWTH_WHY[lang] || NAIL_GROWTH_WHY.en;
  const steps = NAIL_GROWTH_STEPS[lang] || NAIL_GROWTH_STEPS.en;
  const blocks = NAIL_GROWTH_BLOCKS[lang] || NAIL_GROWTH_BLOCKS.en;
  const losses = NAIL_GROWTH_LOSSES[lang] || NAIL_GROWTH_LOSSES.en;
  const choose = NAIL_GROWTH_CHOOSE[lang] || NAIL_GROWTH_CHOOSE.en;
  const limits = NAIL_GROWTH_LIMITS[lang] || NAIL_GROWTH_LIMITS.en;
  const answer = NAIL_GROWTH_ANSWER[lang] || NAIL_GROWTH_ANSWER.en;
  const lp = (path) => (lang === 'fr' ? `/fr-ca${path}` : path);

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-10 pb-12 md:pt-14 md:pb-16 px-4 md:px-8">
        <div className="max-w-[820px] mx-auto">
          <p className="font-['Archivo'] text-[12px] uppercase tracking-[2px] text-[#ae1932] mb-4">
            {t.kicker}
          </p>

          <h1 className="font-['Archivo'] text-[30px] md:text-[42px] font-bold text-gray-900 leading-tight mb-6">
            {seo.h1}
          </h1>

          {/* AEO: direct answer before any preamble. This is the quotable block. */}
          <p className="font-['Archivo'] text-[17px] md:text-[18px] leading-[1.7] text-gray-800 border-l-[3px] border-[#ae1932] pl-5 mb-4">
            {answer}
          </p>

          <p className="font-['Archivo'] text-[13px] text-gray-400 mb-8">
            <Link to={t.altLangPath} className="text-[#ae1932] hover:underline">
              {t.altLang}
            </Link>
          </p>

          {/* Cover. Sits below the direct answer on purpose: that paragraph is
              the block AI Overviews quote, and it should be the first thing in
              the document flow. */}
          <figure className="mb-12">
            <img
              src={NAIL_GROWTH_META.image}
              alt={t.coverAlt}
              width={1200}
              height={1200}
              loading="eager"
              decoding="sync"
              fetchpriority="high"
              className="w-full h-auto rounded-lg"
            />
          </figure>

          {/* 1 — where a nail is made, and where it is lost */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-5">
              {why.heading}
            </h2>
            {why.paragraphs.map((p) => (
              <p
                key={p.slice(0, 40)}
                className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-4"
              >
                {p}
              </p>
            ))}
          </section>

          {/* 2 — the routine (mirrors the HowTo JSON-LD) */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-3">
              {t.protocolHeading}
            </h2>
            <p className="font-['Archivo'] text-[15px] leading-[1.7] text-gray-600 mb-2">
              {t.protocolIntro}
            </p>

            <GuideFigure image={NAIL_GROWTH_IMAGES.routine} lang={lang} />

            <ol className="space-y-6">
              {steps.map((step, i) => (
                <li key={step.name} className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="shrink-0 w-9 h-9 rounded-full bg-[#ae1932] text-white font-['Archivo'] text-[14px] font-bold flex items-center justify-center mt-[2px]"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-['Archivo'] text-[16px] md:text-[17px] font-semibold text-gray-900 mb-2">
                      {step.name}
                    </h3>
                    <p className="font-['Archivo'] text-[15px] leading-[1.75] text-gray-700">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 3 — fortnight by fortnight */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-8">
              {t.blocksHeading}
            </h2>
            <div className="space-y-6">
              {blocks.map((b) => (
                <div
                  key={b.label}
                  className="bg-[#f6f3ef] p-6 md:p-7 rounded-lg"
                >
                  <p className="font-['Archivo'] text-[12px] uppercase tracking-[1.5px] text-[#ae1932] mb-2">
                    {b.label}
                  </p>
                  <h3 className="font-['Archivo'] text-[17px] md:text-[18px] font-semibold text-gray-900 mb-3">
                    {b.title}
                  </h3>
                  <p className="font-['Archivo'] text-[15px] leading-[1.75] text-gray-700">
                    {b.text}
                  </p>
                </div>
              ))}
            </div>

            {/* The before/after sits here rather than in its own section: it
                illustrates what the first fortnight actually changes, and its
                caption draws the line the graphic itself does not. */}
            <GuideFigure image={NAIL_GROWTH_IMAGES.recovery} lang={lang} />
          </section>

          {/* 4 — the losses */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-4">
              {losses.heading}
            </h2>
            <p className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-6">
              {losses.intro}
            </p>
            <ol className="space-y-6">
              {losses.items.map((item, i) => (
                <li key={item.title} className="flex gap-5">
                  <span
                    aria-hidden="true"
                    className="shrink-0 w-9 h-9 rounded-full border border-[#ae1932] text-[#ae1932] font-['Archivo'] text-[14px] font-bold flex items-center justify-center mt-[2px]"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-['Archivo'] text-[16px] md:text-[17px] font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="font-['Archivo'] text-[15px] leading-[1.75] text-gray-700">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* 5 — root / tip / losses, with descriptive anchors to PDPs */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-4">
              {choose.heading}
            </h2>
            <p className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-6">
              {choose.intro}
            </p>
            <ul className="space-y-6">
              {choose.items.map((item) => (
                <li
                  key={item.handle}
                  className="border-l-2 border-gray-200 pl-5"
                >
                  <p className="font-['Archivo'] text-[12px] uppercase tracking-[1px] text-gray-500 mb-2">
                    {item.symptom}
                  </p>
                  <Link
                    to={lp(`/products/${item.handle}`)}
                    className="font-['Archivo'] text-[16px] font-semibold text-[#ae1932] hover:underline"
                  >
                    {item.anchor}
                  </Link>
                  <p className="font-['Archivo'] text-[15px] leading-[1.75] text-gray-700 mt-2">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* 6 — the honest limit of the routine */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-5">
              {limits.heading}
            </h2>
            {limits.paragraphs.map((p) => (
              <p
                key={p.slice(0, 40)}
                className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-4"
              >
                {p}
              </p>
            ))}
          </section>

          {/* Sibling guide. Orphan posts are worth close to nothing, and these
              two are explicitly two halves of one problem: this page is the
              root, that one is the free edge. */}
          <p className="font-['Archivo'] text-[15px] text-gray-600">
            {t.siblingLabel}{' '}
            <Link
              to={t.siblingPath}
              className="text-[#ae1932] font-semibold hover:underline"
            >
              {t.siblingText}
            </Link>
          </p>
        </div>
      </section>

      {/* Products */}
      {products.length > 0 ? (
        <section className="py-12 md:py-16 px-4 md:px-8 bg-[#f6f3ef]">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-2">
              {t.productHeading}
            </h2>
            <p className="font-['Archivo'] text-[15px] text-gray-600 mb-8">
              {t.productIntro}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {products.map((product) => {
                const img =
                  (Array.isArray(product.local_images) &&
                    product.local_images[0]) ||
                  (Array.isArray(product.images) && product.images[0]) ||
                  '';
                const rawTitle =
                  (typeof product.title === 'string' && product.title) ||
                  product.slug ||
                  'Product';
                const title = formatPdpTitle(rawTitle);
                const category =
                  Array.isArray(product.categories) &&
                  product.categories.length > 0
                    ? String(product.categories[0])
                    : '';
                const displayPrice =
                  (product.price_from && product.price_from.trim()) ||
                  (product.price &&
                    product.price.length < 20 &&
                    product.price) ||
                  '';
                return (
                  <BestsellerCard
                    key={product.slug}
                    layout="grid"
                    to={lp(`/products/${product.slug}`)}
                    imageSrc={img}
                    imageAlt={title}
                    name={title}
                    category={category}
                    priceCurrent={displayPrice}
                    meta={getListingMeta(product)}
                    badgeText=""
                    showQuickAdd={false}
                  />
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* FAQ — feeds FAQPage JSON-LD from the same source array */}
      <section className="py-12 md:py-16 px-4 md:px-8">
        <div className="max-w-[820px] mx-auto">
          <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-4">
            {t.faqHeading}
          </h2>
          <div className="border-t border-gray-200">
            {NAIL_GROWTH_FAQS.map((qa, i) => (
              <FaqItem key={qa.question} qa={qa} lang={lang} index={i} />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Link
              to={lp('/products/nailactan-1')}
              className="inline-block text-center px-8 py-3 bg-[#ae1932] text-white font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#8e1428] transition-colors duration-150"
            >
              {t.ctaLabel}
            </Link>
            {/* /nail-diagnosis is the bilingual entry point to all 19 concern
                pages, so this sends readers to the diagnosis half of the
                cluster without the guide having to guess their concern. */}
            <Link
              to={lp('/nail-diagnosis')}
              className="inline-block text-center px-8 py-3 border border-[#ae1932] text-[#ae1932] font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#ae1932] hover:text-white transition-colors duration-150"
            >
              {t.concernLink}
            </Link>
          </div>
        </div>
      </section>

      <MavalaCares />
    </div>
  );
}
