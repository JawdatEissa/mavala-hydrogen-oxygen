import {useState} from 'react';
import {HERO_PRODUCT_FAQS} from '~/data/hero-product-faqs';

/**
 * FAQ accordion for hero product PDPs.
 * Only renders if the product handle has FAQ entries in the hero config.
 *
 * @param {{handle: string}} props
 */
export function ProductFaq({handle}) {
  const faqs = HERO_PRODUCT_FAQS[handle];
  if (!faqs || !faqs.length) return null;

  return (
    <section className="w-full mt-10 md:mt-14 pb-10">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <h2 className="font-['Archivo'] text-[18px] md:text-[22px] font-semibold text-[#272724] uppercase tracking-[1px] mb-6">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
          {faqs.map((faq, i) => (
            <FaqItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * @param {{question: string; answer: string}} props
 */
function FaqItem({question, answer}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left font-['Archivo'] text-[15px] text-[#272724] hover:text-[#ae1932] transition-colors cursor-pointer bg-transparent border-0"
        aria-expanded={open}
      >
        <span className="pr-4 font-medium">{question}</span>
        <svg
          className={`w-5 h-5 shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="pb-4 pr-8">
          <p className="font-['Archivo'] text-[14px] text-gray-600 leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
