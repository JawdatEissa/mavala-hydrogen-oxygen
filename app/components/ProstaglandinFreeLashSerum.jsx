/**
 * Shared view for /blog/prostaglandin-free-lash-serum and its French twin.
 *
 * Both routes render this with a different `lang`, so the EN and FR pages can
 * never drift structurally. All copy lives in ~/data/prostaglandin-free-lash-serum.
 *
 * Fourth guide in the series and structurally the same as the other three —
 * same figure component, same numbered protocol, same CSS-hidden FAQ accordion.
 * It adds one section shape the others do not have: the evidence block, which
 * splits reported effects into reversible and non-reversible. That split is the
 * substance of the page, so it gets its own sub-headings rather than being
 * flattened into prose.
 *
 * Note on the FAQ block: the panels use CSS `hidden` rather than conditional
 * unmounting. Every answer has to be present in the server-rendered HTML for it
 * to be crawlable — an accordion that unmounts its closed panels ships an empty
 * page to Google, and the FAQPage schema then describes content that is not on
 * the page. That matters more here than usual: Search Console shows assistants
 * already querying this product with conversational questions, and the answers
 * are only citable if they are in the HTML.
 */
import {Link} from 'react-router';
import {useState} from 'react';
import {BestsellerCard} from '~/components/BestsellerCard';
import {MavalaCares} from '~/components/MavalaCares';
import {formatPdpTitle} from '~/lib/pdp-copy';
import {getListingMeta} from '~/lib/product-meta';
import {
  LASH_SEO,
  LASH_ANSWER,
  LASH_WHY,
  LASH_EVIDENCE,
  LASH_LABEL,
  LASH_STEPS,
  LASH_BLOCKS,
  LASH_CHOOSE,
  LASH_EXTENSIONS,
  LASH_FAQS,
  LASH_META,
  LASH_IMAGES,
} from '~/data/prostaglandin-free-lash-serum';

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
    kicker: 'The lash serum guide',
    protocolHeading: 'The 8-week routine',
    protocolIntro:
      'Eight steps, three of which are about removing make-up rather than applying serum — which is roughly the right ratio.',
    blocksHeading: 'What to expect, and why it takes this long',
    faqHeading: 'Questions people ask before they start',
    productHeading: 'What to use',
    productIntro:
      'Four jobs: the serum, the brows, the removal, and what you wear meanwhile.',
    ctaLabel: 'Shop Double-Lash',
    concernLink: 'See all eye care',
    altLang: 'Version française',
    altLangPath: '/fr-ca/blog/prostaglandin-free-lash-serum',
    siblingLabel: 'Also a guide:',
    siblingText:
      'Why your nails aren’t growing — the 6-week night routine',
    siblingPath: '/blog/nail-growth-plan',
    // Describes the cover photograph. Update this whenever LASH_META.image
    // changes — alt text that describes a different picture is worse than none.
    coverAlt:
      'A smiling woman holding a 10 ml bottle of MAVALA Double-Lash serum beside her eye, with an “ophthalmologically tested” badge in the corner.',
  },
  fr: {
    kicker: 'Le guide des sérums à cils',
    protocolHeading: 'La routine de 8 semaines',
    protocolIntro:
      "Huit étapes, dont trois portent sur le démaquillage plutôt que sur l'application du sérum — ce qui est à peu près la bonne proportion.",
    blocksHeading: "À quoi s'attendre, et pourquoi c'est si long",
    faqHeading: 'Les questions qu’on se pose avant de commencer',
    productHeading: 'Quoi utiliser',
    productIntro:
      'Quatre métiers : le sérum, les sourcils, le démaquillage, et ce qu’on porte entre-temps.',
    ctaLabel: 'Voir le Double-Lash',
    concernLink: 'Voir tous les soins des yeux',
    altLang: 'English version',
    altLangPath: '/blog/prostaglandin-free-lash-serum',
    siblingLabel: 'Autre guide :',
    siblingText:
      'Pourquoi vos ongles ne poussent pas — la cure du soir de 6 semaines',
    siblingPath: '/fr-ca/blog/nail-growth-plan',
    coverAlt:
      "Une femme souriante tenant un flacon de 10 ml de sérum MAVALA Double-Lash près de son œil, avec un macaron « testé sous contrôle ophtalmologique » dans le coin.",
  },
};

function FaqItem({qa, lang, index}) {
  const [open, setOpen] = useState(index === 0);
  const question = lang === 'fr' ? qa.question_fr : qa.question;
  const answer = lang === 'fr' ? qa.answer_fr : qa.answer;
  const panelId = `lash-faq-panel-${index}`;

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

export function ProstaglandinFreeLashSerum({lang = 'en', products = []}) {
  const t = T[lang] || T.en;
  const seo = LASH_SEO[lang] || LASH_SEO.en;
  const why = LASH_WHY[lang] || LASH_WHY.en;
  const evidence = LASH_EVIDENCE[lang] || LASH_EVIDENCE.en;
  const label = LASH_LABEL[lang] || LASH_LABEL.en;
  const steps = LASH_STEPS[lang] || LASH_STEPS.en;
  const blocks = LASH_BLOCKS[lang] || LASH_BLOCKS.en;
  const choose = LASH_CHOOSE[lang] || LASH_CHOOSE.en;
  const extensions = LASH_EXTENSIONS[lang] || LASH_EXTENSIONS.en;
  const answer = LASH_ANSWER[lang] || LASH_ANSWER.en;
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
              src={LASH_META.image}
              alt={t.coverAlt}
              width={1200}
              height={1499}
              loading="eager"
              decoding="sync"
              fetchpriority="high"
              className="w-full h-auto rounded-lg"
            />
          </figure>

          {/* 1 — what is in most lash serums */}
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

          {/* 2 — the evidence, split by what reverses and what does not */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-4">
              {evidence.heading}
            </h2>
            <p className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-6">
              {evidence.intro}
            </p>

            <div className="grid md:grid-cols-2 gap-5 mb-8">
              <div className="bg-[#f6f3ef] p-6 rounded-lg">
                <h3 className="font-['Archivo'] text-[15px] font-semibold text-gray-900 mb-3 uppercase tracking-[1px]">
                  {evidence.reversibleHeading}
                </h3>
                <ul className="space-y-3">
                  {evidence.reversible.map((x) => (
                    <li
                      key={x.slice(0, 30)}
                      className="font-['Archivo'] text-[15px] leading-[1.7] text-gray-700"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              {/* The permanent column is deliberately the emphasised one — it is
                  the fact the entire category question turns on. */}
              <div className="bg-white border-2 border-[#ae1932] p-6 rounded-lg">
                <h3 className="font-['Archivo'] text-[15px] font-semibold text-[#ae1932] mb-3 uppercase tracking-[1px]">
                  {evidence.permanentHeading}
                </h3>
                <ul className="space-y-3">
                  {evidence.permanent.map((x) => (
                    <li
                      key={x.slice(0, 30)}
                      className="font-['Archivo'] text-[15px] leading-[1.7] text-gray-700"
                    >
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {evidence.afterParagraphs.map((p) => (
              <p
                key={p.slice(0, 40)}
                className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-4"
              >
                {p}
              </p>
            ))}
          </section>

          {/* 3 — how to read a label */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-4">
              {label.heading}
            </h2>
            <p className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-6">
              {label.intro}
            </p>

            <GuideFigure image={LASH_IMAGES.pack} lang={lang} />

            <ol className="space-y-6">
              {label.items.map((item, i) => (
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

          {/* 4 — the routine (mirrors the HowTo JSON-LD) */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-3">
              {t.protocolHeading}
            </h2>
            <p className="font-['Archivo'] text-[15px] leading-[1.7] text-gray-600 mb-6">
              {t.protocolIntro}
            </p>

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

          {/* 5 — the timeline and the growth cycle behind it */}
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

            <GuideFigure image={LASH_IMAGES.results} lang={lang} />
          </section>

          {/* 6 — what to use, with descriptive anchors to PDPs */}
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

          {/* 7 — extensions */}
          <section className="mb-14">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-5">
              {extensions.heading}
            </h2>
            {extensions.paragraphs.map((p) => (
              <p
                key={p.slice(0, 40)}
                className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-4"
              >
                {p}
              </p>
            ))}
          </section>

          {/* Sibling guide. Orphan posts are worth close to nothing. */}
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
            {LASH_FAQS.map((qa, i) => (
              <FaqItem key={qa.question} qa={qa} lang={lang} index={i} />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Link
              to={lp('/products/double-lash')}
              className="inline-block text-center px-8 py-3 bg-[#ae1932] text-white font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#8e1428] transition-colors duration-150"
            >
              {t.ctaLabel}
            </Link>
            <Link
              to={lp('/eye-beauty')}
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
