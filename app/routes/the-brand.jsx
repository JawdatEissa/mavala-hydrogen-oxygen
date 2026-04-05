import {Link} from 'react-router';
import brandPage from '~/data/brand-page.json';

/**
 * @type {Route.MetaFunction}
 */
export const meta = () => {
  return [
    {title: 'The Brand | Mavala Switzerland'},
    {
      name: 'description',
      content:
        "Discover MAVALA's heritage, mission, and commitment to excellence in Swiss beauty since 1959.",
    },
  ];
};

/**
 * @param {{content?: Array<Record<string, unknown>>}} props
 */
function SectionBlocks({content}) {
  if (!content?.length) return null;
  return (
    <div className="space-y-4 font-['Archivo'] text-[15px] text-[#4a4a4a] leading-relaxed">
      {content.map((block, i) => {
        if (block.type === 'paragraph') {
          return (
            <p key={i}>{String(block.text || '')}</p>
          );
        }
        if (block.type === 'bold') {
          return (
            <p key={i} className="font-semibold text-[#272724]">
              {String(block.text || '')}
            </p>
          );
        }
        if (block.type === 'note') {
          return (
            <p key={i} className="text-sm text-gray-500">
              {String(block.text || '')}
            </p>
          );
        }
        if (block.type === 'bullets' && Array.isArray(block.items)) {
          return (
            <ul key={i} className="list-disc pl-6 space-y-2">
              {block.items.map((item, j) => (
                <li key={j}>{String(item)}</li>
              ))}
            </ul>
          );
        }
        return null;
      })}
    </div>
  );
}

/**
 * @param {{section: Record<string, unknown>}} props
 */
function BrandSection({section}) {
  const subsections = section.subsections;
  return (
    <section
      id={String(section.id)}
      className="max-w-3xl mx-auto px-6 py-12 border-b border-gray-100"
    >
      <h2 className="font-['Archivo'] text-[22px] font-semibold text-[#ae1932] uppercase tracking-wide mb-2">
        {String(section.title)}
      </h2>
      {section.subtitle ? (
        <p className="font-['Archivo'] text-[15px] text-gray-600 mb-6">
          {String(section.subtitle)}
        </p>
      ) : null}
      <SectionBlocks content={section.content} />
      {Array.isArray(subsections)
        ? subsections.map((sub) => (
            <div key={String(sub.id)} className="mt-10">
              <h3 className="font-['Archivo'] text-lg font-semibold text-[#272724] mb-3">
                {String(sub.title)}
              </h3>
              <SectionBlocks content={sub.content} />
            </div>
          ))
        : null}
    </section>
  );
}

export default function TheBrandPage() {
  const d = brandPage;
  const historySection = d.sections?.find((s) => s.id === 'history');

  return (
    <div className="pt-[90px]">
      <section className="relative w-full bg-black max-h-[85vh] overflow-hidden flex justify-center">
        <video
          src={d.video_url}
          autoPlay
          muted
          loop
          playsInline
          className="w-full max-h-[85vh] object-cover"
        />
      </section>

      <div className="max-w-3xl mx-auto px-6 py-14 text-center">
        <h1 className="font-['Archivo'] text-2xl md:text-3xl font-light text-[#272724] leading-snug">
          {d.hero_title}
        </h1>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          <img
            src="/brand-mission-1.jpg"
            alt="Mavala mission"
            className="w-full rounded-sm object-cover"
          />
          <img
            src="/brand-mission-2.jpg"
            alt="Mavala mission"
            className="w-full rounded-sm object-cover"
          />
        </div>
      </div>

      {d.sections
        ?.filter((s) => s.id !== 'history')
        .map((section) => <BrandSection key={section.id} section={section} />)}

      {historySection?.timeline ? (
        <section className="max-w-3xl mx-auto px-6 py-12">
          <h2 className="font-['Archivo'] text-[22px] font-semibold text-[#ae1932] uppercase tracking-wide mb-6">
            {String(historySection.title)}
          </h2>
          {historySection.quote ? (
            <blockquote className="font-['Archivo'] text-[15px] text-gray-700 italic border-l-4 border-[#ae1932] pl-4 mb-10">
              {String(historySection.quote.text)}
              <footer className="mt-2 not-italic text-sm text-gray-500">
                — {String(historySection.quote.author)}
              </footer>
            </blockquote>
          ) : null}
          <ol className="space-y-6">
            {historySection.timeline.map((item, idx) => (
              <li key={idx} className="flex gap-4">
                <span className="font-['Archivo'] text-2xl text-[#ae1932] shrink-0 w-16">
                  {item.year}
                </span>
                <div>
                  <p className="font-['Archivo'] font-semibold text-[#272724]">
                    {item.event}
                  </p>
                  <p className="font-['Archivo'] text-sm text-gray-600 mt-1">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <div className="flex justify-center pb-16">
        <Link
          to="/collections/all"
          className="inline-block px-8 py-3 border-2 border-[#ae1932] text-[#ae1932] font-['Archivo'] text-xs uppercase tracking-widest hover:bg-[#ae1932] hover:text-white transition-colors"
        >
          Shop products
        </Link>
      </div>
    </div>
  );
}

/** @typedef {import('./+types/the-brand').Route} Route */
