import {Link} from 'react-router';

/**
 * Server-rendered breadcrumbs. The same `items` array feeds both this
 * visible component and the BreadcrumbList JSON-LD built by `seo.js`.
 *
 * @param {{items: Array<{name: string; url: string}>; variant?: 'page' | 'inline'}} props
 */
export function Breadcrumbs({items, variant = 'page'}) {
  if (!items || items.length < 2) return null;

  const isInline = variant === 'inline';

  return (
    <nav
      aria-label="Breadcrumb"
      className={
        isInline
          ? 'w-full mb-1.5'
          : 'w-full max-w-[2000px] mx-auto px-4 md:px-8 pt-0 pb-0 mb-0'
      }
    >
      <ol
        className={`flex min-w-0 items-center font-['Archivo'] overflow-hidden ${
          isInline
            ? 'm-0 list-none pl-0 text-sm text-gray-500'
            : 'text-[11px] md:text-[13px] text-gray-500'
        }`}
      >
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li
              key={item.url}
              className="inline-flex items-center whitespace-nowrap shrink-0 last:shrink last:min-w-0"
            >
              {isLast ? (
                <span
                  className={`truncate ${isInline ? 'text-gray-500' : 'text-gray-700'}`}
                  aria-current="page"
                >
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    to={item.url}
                    className={
                      isInline
                        ? 'text-[#0070bb] hover:underline'
                        : 'hover:text-[#ae1932] transition-colors'
                    }
                    prefetch="intent"
                  >
                    {item.name}
                  </Link>
                  <span aria-hidden="true" className="text-gray-300 mx-1">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
