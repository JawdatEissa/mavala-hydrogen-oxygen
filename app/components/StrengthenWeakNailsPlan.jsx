/**
 * Shared view for /blog/strengthen-weak-nails-plan and its French twin.
 *
 * Both routes render this with a different `lang`, so the EN and FR pages can
 * never drift structurally. All copy lives in ~/data/strengthen-weak-nails-plan.
 *
 * Structurally this mirrors StopNailBitingPlan.jsx on purpose — same figure
 * component, same numbered protocol, same CSS-hidden FAQ accordion. Two guide
 * pages that behave differently for no reason are two pages to maintain.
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
  WEAK_NAILS_SEO,
  WEAK_NAILS_ANSWER,
  WEAK_NAILS_WHY,
  WEAK_NAILS_STEPS,
  WEAK_NAILS_BLOCKS,
  WEAK_NAILS_MISTAKES,
  WEAK_NAILS_CHOOSE,
  WEAK_NAILS_AFTER,
  WEAK_NAILS_FAQS,
  WEAK_NAILS_META,
  WEAK_NAILS_IMAGES,
} from '~/data/strengthen-weak-nails-plan';

/**
 * In-article figure.
 *
 * `width`/`height` are always set so the browser reserves the space before the
 * file arrives — without them the text below jumps as each image loads, which
 * is a Core Web Vitals (CLS) problem as much as an irritating one.
 *
 * Renders nothing when `image` is null, which is how the optional post-acrylic
 * figure stays optional.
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
    kicker: 'The weak-nail plan',
    protocolHeading: 'The 12-week routine',
    protocolIntro:
      'Eight steps, three of which are about what not to do. The frequency matters more than the quantity, and the calendar is set by how fast a nail grows rather than by the product.',
    blocksHeading: 'What to expect, four weeks at a time',
    faqHeading: 'Questions people ask before they start',
    productHeading: 'What to use',
    productIntro:
      'Four different jobs, six products. Match them to what the nail is doing.',
    ctaLabel: 'Shop Scientifique K+',
    concernLink: 'Diagnose your nail concern',
    altLang: 'Version française',
    altLangPath: '/fr-ca/blog/strengthen-weak-nails-plan',
    siblingLabel: 'Also a guide:',
    siblingText: 'How to stop nail biting — the 33-day plan',
    siblingPath: '/blog/stop-nail-biting-plan',
    // Describes the cover graphic. Update this whenever WEAK_NAILS_META.image
    // changes — alt text that describes a different picture is worse than none.
    coverAlt:
      'A hand with a soft pink manicure holding a 5 ml bottle of MAVALA Scientifique K+ Pro Keratin nail hardener above a red display tray of MAVALA bottles.',
  },
  fr: {
    kicker: 'Le plan ongles fragiles',
    protocolHeading: 'La routine de 12 semaines',
    protocolIntro:
      "Huit étapes, dont trois portent sur ce qu'il ne faut pas faire. La fréquence compte plus que la quantité, et le calendrier est fixé par la vitesse de pousse de l'ongle, pas par le produit.",
    blocksHeading: "À quoi s'attendre, quatre semaines à la fois",
    faqHeading: 'Les questions qu’on se pose avant de commencer',
    productHeading: 'Quoi utiliser',
    productIntro:
      "Quatre métiers différents, six produits. Choisissez selon ce que fait l'ongle.",
    ctaLabel: 'Voir le Scientifique K+',
    concernLink: 'Diagnostiquer votre problème d’ongles',
    altLang: 'English version',
    altLangPath: '/blog/strengthen-weak-nails-plan',
    siblingLabel: 'Autre guide :',
    siblingText: 'Comment arrêter de se ronger les ongles — le plan 33 jours',
    siblingPath: '/fr-ca/blog/stop-nail-biting-plan',
    coverAlt:
      "Une main à la manucure rose tenant un flacon de 5 ml du durcisseur MAVALA Scientifique K+ Pro Keratin au-dessus d'un présentoir rouge de flacons MAVALA.",
  },
};

function FaqItem({qa, lang, index}) {
  const [open, setOpen] = useState(index === 0);
  const question = lang === 'fr' ? qa.question_fr : qa.question;
  const answer = lang === 'fr' ? qa.answer_fr : qa.answer;
  const panelId = `weak-nails-faq-panel-${index}`;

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

export function StrengthenWeakNailsPlan({lang = 'en', products = []}) {
  const t = T[lang] || T.en;
  const seo = WEAK_NAILS_SEO[lang] || WEAK_NAILS_SEO.en;
  const why = WEAK_NAILS_WHY[lang] || WEAK_NAILS_WHY.en;
  const steps = WEAK_NAILS_STEPS[lang] || WEAK_NAILS_STEPS.en;
  const blocks = WEAK_NAILS_BLOCKS[lang] || WEAK_NAILS_BLOCKS.en;
  const mistakes = WEAK_NAILS_MISTAKES[lang] || WEAK_NAILS_MISTAKES.en;
  const choose = WEAK_NAILS_CHOOSE[lang] || WEAK_NAILS_CHOOSE.en;
  const after = WEAK_NAILS_AFTER[lang] || WEAK_NAILS_AFTER.en;
  const answer = WEAK_NAILS_ANSWER[lang] || WEAK_NAILS_ANSWER.en;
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
              src={WEAK_NAILS_META.image}
              alt={t.coverAlt}
              width={1200}
              height={1200}
              loading="eager"
              decoding="sync"
              fetchpriority="high"
              className="w-full h-auto rounded-lg"
            />
          </figure>

          {/* 1 — why nails break, and why harder is not stronger */}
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

            <GuideFigure image={WEAK_NAILS_IMAGES.protocol} lang={lang} />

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

          {/* 3 — four-week blocks */}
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
          </section>

          {/* 4 — the four mistakes */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-4">
              {mistakes.heading}
            </h2>
            <p className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-6">
              {mistakes.intro}
            </p>
            <ol className="space-y-6">
              {mistakes.items.map((item, i) => (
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

          {/* 5 — which treatment, with descriptive anchors to PDPs */}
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
                  <p className="font-['Archivo'] text-[13px] uppercase tracking-[1px] text-gray-500 mb-2">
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

          {/* 6 — after acrylics, gels or dip powder */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-5">
              {after.heading}
            </h2>
            <GuideFigure image={WEAK_NAILS_IMAGES.recovery} lang={lang} />
            {after.paragraphs.map((p) => (
              <p
                key={p.slice(0, 40)}
                className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-4"
              >
                {p}
              </p>
            ))}
          </section>

          {/* Sibling guide. Orphan posts are worth close to nothing, and these
              two share an audience: the repair section of the 33-day plan
              routes here, and this routes back. */}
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
            {WEAK_NAILS_FAQS.map((qa, i) => (
              <FaqItem key={qa.question} qa={qa} lang={lang} index={i} />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Link
              to={lp('/products/mavala-scientifique-k')}
              className="inline-block text-center px-8 py-3 bg-[#ae1932] text-white font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#8e1428] transition-colors duration-150"
            >
              {t.ctaLabel}
            </Link>
            {/* /nail-diagnosis is the interactive entry point to all 19 concern
                pages, and it is bilingual — so this sends readers to the
                diagnosis half of the cluster without this page having to guess
                which concern they have. */}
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
