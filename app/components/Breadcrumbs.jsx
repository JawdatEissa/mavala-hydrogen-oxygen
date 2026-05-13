import {Link} from 'react-router';

/**
 * Server-rendered breadcrumbs. The same `items` array feeds both this
 * visible component and the BreadcrumbList JSON-LD built by `seo.js`.
 *
 * @param {{items: Array<{name: string; url: string}>}} props
 */
export function Breadcrumbs({items}) {
  if (!items || items.length < 2) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className="w-full max-w-[2000px] mx-auto px-4 md:px-8 pt-2 pb-0"
    >
      <ol className="flex flex-wrap items-center gap-1 text-[13px] font-['Archivo'] text-gray-500">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={item.url} className="flex items-center gap-1">
              {i > 0 && (
                <span aria-hidden="true" className="text-gray-300 mx-0.5">
                  /
                </span>
              )}
              {isLast ? (
                <span className="text-gray-700" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.url}
                  className="hover:text-[#ae1932] transition-colors"
                  prefetch="intent"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
