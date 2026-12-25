/**
 * Generic renderer for the guide-style blog posts added in the 2026-09 SEO pass.
 *
 * WHY THIS EXISTS RATHER THAN A FOURTH HAND-BUILT COMPONENT
 * --------------------------------------------------------
 * `StopNailBitingPlan`, `NailGrowthPlan` and `StrengthenWeakNailsPlan` are each
 * a bespoke component because each has a genuinely different spine — a 33-day
 * calendar, a 6-week routine, a regimen. The two posts added on 2026-09-04
 * (`nail-biting-children-by-age`, `do-bitter-nail-polishes-work`) are prose
 * essays with the same shape as each other: direct answer, a run of sections,
 * an optional comparison table, product cards, FAQ. Cloning a 450-line
 * component twice for that would guarantee the two drift apart.
 *
 * So the *section model* is generic and the copy stays in the data files, the
 * same division the existing guides use. Visual language is copied from
 * `StopNailBitingPlan` deliberately — a reader moving between the four guides
 * should not be able to tell that one of them renders through a different
 * component.
 *
 * SECTION MODEL — a section is one of:
 *   {heading, paragraphs: []}                    prose
 *   {heading, intro?, items: [{anchor, handle, text}]}   linked product list
 *   {heading, intro?, cards: [{label, title, text}]}     the beige card stack
 *   {heading, intro?, table: {columns: [], rows: [[]]}}  comparison table
 *   {heading, intro?, steps: [{name, text}]}             numbered list
 * Any section may carry `note` — a smaller caveat paragraph under it.
 *
 * ACCESSIBILITY / CRAWLABILITY NOTE
 * FAQ panels use CSS `hidden` rather than conditional unmounting, matching the
 * PDP tabs and the other three guides. Every answer has to be present in the
 * server-rendered HTML or it is invisible to Google and to answer engines —
 * an accordion that unmounts its closed panels ships an empty page.
 */
import {Link} from 'react-router';
import {useState} from 'react';
import {BestsellerCard} from '~/components/BestsellerCard';
import {MavalaCares} from '~/components/MavalaCares';
import {formatPdpTitle} from '~/lib/pdp-copy';
import {getListingMeta} from '~/lib/product-meta';

const UI = {
  en: {
    productHeading: 'What to use',
    faqHeading: 'Questions people ask',
    altLang: 'Version française',
  },
  fr: {
    productHeading: 'Quoi utiliser',
    faqHeading: 'Les questions qu’on se pose',
    altLang: 'English version',
  },
};

function FaqItem({qa, lang, index}) {
  const [open, setOpen] = useState(index === 0);
  const question = lang === 'fr' ? qa.question_fr : qa.question;
  const answer = lang === 'fr' ? qa.answer_fr : qa.answer;
  const panelId = `guide-faq-panel-${index}`;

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

function Prose({paragraphs}) {
  return paragraphs.map((p) => (
    <p
      key={p.slice(0, 40)}
      className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-4"
    >
      {p}
    </p>
  ));
}

/**
 * Comparison table. Wrapped in its own `overflow-x-auto` container so a wide
 * table scrolls inside itself instead of making the whole page scroll
 * sideways on a phone — 73% of this page's traffic is mobile.
 */
function CompareTable({table}) {
  return (
    <div className="overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0">
      <table className="w-full min-w-[520px] border-collapse font-['Archivo'] text-[14px] md:text-[15px]">
        <thead>
          <tr>
            {table.columns.map((c) => (
              <th
                key={c}
                scope="col"
                className="text-left align-bottom border-b-2 border-[#ae1932] pb-3 pr-4 font-semibold text-gray-900"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={String(row[0])} className="border-b border-gray-200">
              {row.map((cell, ci) => (
                <td
                  key={`${row[0]}-${table.columns[ci] || ci}`}
                  className={
                    ci === 0
                      ? 'py-4 pr-4 align-top font-semibold text-gray-900'
                      : 'py-4 pr-4 align-top leading-[1.7] text-gray-700'
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({section, lp}) {
  return (
    <section className="mb-14">
      <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-5">
        {section.heading}
      </h2>

      {section.intro ? (
        <p className="font-['Archivo'] text-[15px] md:text-[16px] leading-[1.75] text-gray-700 mb-6">
          {section.intro}
        </p>
      ) : null}

      {section.paragraphs ? <Prose paragraphs={section.paragraphs} /> : null}

      {section.table ? <CompareTable table={section.table} /> : null}

      {section.steps ? (
        <ol className="space-y-6">
          {section.steps.map((step, i) => (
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
      ) : null}

      {section.cards ? (
        <div className="space-y-6">
          {section.cards.map((c) => (
            <div key={c.title} className="bg-[#f6f3ef] p-6 md:p-7 rounded-lg">
              {c.label ? (
                <p className="font-['Archivo'] text-[12px] uppercase tracking-[1.5px] text-[#ae1932] mb-2">
                  {c.label}
                </p>
              ) : null}
              <h3 className="font-['Archivo'] text-[17px] md:text-[18px] font-semibold text-gray-900 mb-3">
                {c.title}
              </h3>
              <p className="font-['Archivo'] text-[15px] leading-[1.75] text-gray-700">
                {c.text}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      {/* Descriptive anchors only. The content plan's cross-cutting rule:
          every post links to at least one PDP with a descriptive anchor
          ("bitter nail polish"), never "shop now" or "click here". */}
      {section.items ? (
        <ul className="space-y-5">
          {section.items.map((item) => (
            <li key={item.anchor} className="border-l-2 border-gray-200 pl-5">
              {item.handle ? (
                <Link
                  to={lp(
                    item.path ? item.path : `/products/${item.handle}`,
                  )}
                  className="font-['Archivo'] text-[16px] font-semibold text-[#ae1932] hover:underline"
                >
                  {item.anchor}
                </Link>
              ) : (
                <span className="font-['Archivo'] text-[16px] font-semibold text-gray-900">
                  {item.anchor}
                </span>
              )}
              <p className="font-['Archivo'] text-[15px] leading-[1.75] text-gray-700 mt-2">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      ) : null}

      {section.note ? (
        <p className="font-['Archivo'] text-[14px] leading-[1.7] text-gray-500 mt-6 border-l-2 border-gray-200 pl-4">
          {section.note}
        </p>
      ) : null}
    </section>
  );
}

/**
 * @param {{
 *   lang?: 'en' | 'fr';
 *   content: Record<string, any>;   // the *_CONTENT[lang] object
 *   meta: Record<string, any>;      // the *_META object
 *   seo: Record<string, any>;       // the *_SEO[lang] object
 *   faqs: Array<Record<string, any>>;
 *   products?: Array<Record<string, any>>;
 *   ctas?: Array<{label: string; path: string; primary?: boolean}>;
 * }} props
 */
export function GuideArticle({
  lang = 'en',
  content,
  meta,
  seo,
  faqs,
  products = [],
  ctas = [],
}) {
  const ui = UI[lang] || UI.en;
  const lp = (path) => (lang === 'fr' ? `/fr-ca${path}` : path);
  const altPath = lang === 'fr' ? meta.path : meta.frPath;

  return (
    <div className="min-h-screen bg-white">
      <section className="pt-10 pb-12 md:pt-14 md:pb-16 px-4 md:px-8">
        <div className="max-w-[820px] mx-auto">
          <p className="font-['Archivo'] text-[12px] uppercase tracking-[2px] text-[#ae1932] mb-4">
            {content.kicker}
          </p>

          <h1 className="font-['Archivo'] text-[30px] md:text-[42px] font-bold text-gray-900 leading-tight mb-6">
            {seo.h1}
          </h1>

          {/* AEO: the direct answer sits before any preamble, and before the
              cover image, because this is the block AI Overviews and AI Mode
              quote. Everything else on the page is context for it. */}
          <p className="font-['Archivo'] text-[17px] md:text-[18px] leading-[1.7] text-gray-800 border-l-[3px] border-[#ae1932] pl-5 mb-4">
            {content.answer}
          </p>

          <p className="font-['Archivo'] text-[13px] text-gray-400 mb-8">
            <Link to={altPath} className="text-[#ae1932] hover:underline">
              {ui.altLang}
            </Link>
          </p>

          {meta.image ? (
            <figure className="mb-12">
              <img
                src={meta.image}
                alt={content.coverAlt}
                width={1600}
                height={1600}
                loading="eager"
                decoding="sync"
                // Lowercase on purpose: React 18 drops the camelCase
                // `fetchPriority` prop with a warning, so the hint never
                // reaches the browser. Same note as StopNailBitingPlan.
                // eslint-disable-next-line react/no-unknown-property
                fetchpriority="high"
                className="w-full h-auto rounded-lg"
              />
            </figure>
          ) : null}

          {content.sections.map((s) => (
            <Section key={s.heading} section={s} lp={lp} />
          ))}
        </div>
      </section>

      {products.length > 0 ? (
        <section className="py-12 md:py-16 px-4 md:px-8 bg-[#f6f3ef]">
          <div className="max-w-[1000px] mx-auto">
            <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-2">
              {ui.productHeading}
            </h2>
            {content.productIntro ? (
              <p className="font-['Archivo'] text-[15px] text-gray-600 mb-8">
                {content.productIntro}
              </p>
            ) : null}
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

      {/* FAQ — rendered from the same array that feeds the FAQPage JSON-LD,
          so the visible answers and the structured ones cannot drift. */}
      <section className="py-12 md:py-16 px-4 md:px-8">
        <div className="max-w-[820px] mx-auto">
          <h2 className="font-['Archivo'] text-[22px] md:text-[26px] font-bold text-gray-900 mb-4">
            {content.faqHeading || ui.faqHeading}
          </h2>
          <div className="border-t border-gray-200">
            {faqs.map((qa, i) => (
              <FaqItem key={qa.question} qa={qa} lang={lang} index={i} />
            ))}
          </div>

          {ctas.length ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
              {ctas.map((cta) => (
                <Link
                  key={cta.path}
                  to={lp(cta.path)}
                  className={
                    cta.primary
                      ? "inline-block text-center px-8 py-3 bg-[#ae1932] text-white font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#8e1428] transition-colors duration-150"
                      : "inline-block text-center px-8 py-3 border border-[#ae1932] text-[#ae1932] font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#ae1932] hover:text-white transition-colors duration-150"
                  }
                >
                  {cta.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <MavalaCares />
    </div>
  );
}
