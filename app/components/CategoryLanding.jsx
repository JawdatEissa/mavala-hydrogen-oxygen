import {Link} from 'react-router';

/**
 * @param {{imageSrc: string; alt: string; heightClassName?: string; objectPosition?: string}} props
 */
export function CategoryHero({
  imageSrc,
  alt,
  heightClassName = 'h-[70vh] md:h-[85vh]',
  objectPosition = '50% 20%',
}) {
  return (
    <section className={`relative w-full overflow-hidden ${heightClassName}`}>
      <img
        src={imageSrc}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
        style={{objectPosition}}
      />
    </section>
  );
}

/**
 * @param {{
 *   title: string;
 *   description?: string;
 *   buttons?: Array<{label: string; to: string}>;
 * }} props
 */
export function CategoryIntro({title, description, buttons}) {
  return (
    <section className="py-12 md:py-20 px-4 md:px-8 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-['Archivo'] text-[28px] md:text-[36px] font-semibold text-[#ae1932] uppercase tracking-wide mb-6">
          {title}
        </h1>
        {description ? (
          <p className="font-['Archivo'] text-[15px] md:text-[16px] text-gray-700 leading-relaxed mb-10 max-w-3xl mx-auto">
            {description}
          </p>
        ) : null}
        {buttons && buttons.length > 0 ? (
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            {buttons.map((button, idx) => (
              <Link
                key={idx}
                to={button.to}
                className="inline-block px-8 py-3 border-2 border-[#ae1932] bg-transparent text-[#ae1932] font-['Archivo'] text-[13px] font-medium uppercase tracking-wider hover:bg-[#ae1932] hover:text-white transition-colors duration-150"
              >
                {button.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
