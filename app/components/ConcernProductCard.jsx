import {Link} from 'react-router';

/**
 * @param {{product: Record<string, unknown>}} props
 */
export function ConcernProductCard({product}) {
  const slug = String(product.slug || '');
  const scraped = product;
  const img =
    (Array.isArray(scraped.local_images) && scraped.local_images[0]) ||
    (Array.isArray(scraped.images) && scraped.images[0]) ||
    '';
  const title =
    (typeof scraped.title === 'string' && scraped.title) || slug || 'Product';

  return (
    <Link to={`/products/${slug}`} className="group block">
      <div className="relative w-full bg-[#f5f5f5] aspect-square flex items-center justify-center p-4 rounded-[3px]">
        {img ? (
          <img
            src={img}
            alt={title}
            className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : null}
      </div>
      <p className="mt-3 font-['Archivo'] text-[14px] text-left text-[#1a1a1a] leading-snug">
        {title}
      </p>
    </Link>
  );
}
