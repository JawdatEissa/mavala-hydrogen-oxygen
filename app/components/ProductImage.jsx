import {Image} from '@shopify/hydrogen';
import {useState} from 'react';

/**
 * @param {{
 *   image: ProductVariantFragment['image'];
 *   images?: Array<{url: string; altText?: string | null; id?: string; width?: number; height?: number}>;
 * }}
 */
export function ProductImage({image, images}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const allImages = buildImageList(image, images);

  const openLightbox = (idx) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  if (allImages.length === 0) {
    return (
      <div className="bg-[#f5f5f5] aspect-square flex items-center justify-center rounded-sm">
        <span className="text-gray-400 text-sm font-['Archivo']">
          No image available
        </span>
      </div>
    );
  }

  const mainImg = allImages[0];
  const extras = allImages.slice(1);

  return (
    <div className="product-gallery">
      {/* Mobile: single main + thumbnails */}
      <div className="md:hidden">
        <div
          className="bg-[#f5f5f5] aspect-square flex items-center justify-center p-6 cursor-pointer rounded-sm"
          onClick={() => openLightbox(0)}
        >
          {mainImg.data ? (
            <Image
              alt={mainImg.alt}
              data={mainImg.data}
              aspectRatio="1/1"
              className="w-full h-full object-contain"
              sizes="100vw"
            />
          ) : (
            <img
              src={mainImg.url}
              alt={mainImg.alt}
              className="w-full h-full object-contain"
              loading="eager"
            />
          )}
        </div>
        {extras.length > 0 && (
          <div className="flex gap-1 mt-2 overflow-x-auto scrollbar-hide">
            {allImages.map((img, idx) => (
              <button
                key={img.url || idx}
                type="button"
                onClick={() => openLightbox(idx)}
                className="flex-shrink-0 w-16 h-16 bg-[#f5f5f5] rounded-sm overflow-hidden"
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Desktop: grid layout */}
      <div className="hidden md:block">
        {extras.length >= 2 ? (
          <div className="grid grid-cols-[60%_40%] gap-2">
            <div
              className="bg-[#f5f5f5] aspect-square flex items-center justify-center p-8 cursor-pointer rounded-sm"
              onClick={() => openLightbox(0)}
            >
              {mainImg.data ? (
                <Image
                  alt={mainImg.alt}
                  data={mainImg.data}
                  aspectRatio="1/1"
                  className="w-full h-full object-contain"
                  sizes="(min-width: 768px) 36vw, 100vw"
                />
              ) : (
                <img
                  src={mainImg.url}
                  alt={mainImg.alt}
                  className="w-full h-full object-contain"
                  loading="eager"
                />
              )}
            </div>
            <div className="flex flex-col gap-2">
              {extras.slice(0, 2).map((img, idx) => (
                <div
                  key={img.url || idx}
                  className="bg-white flex-1 flex items-center justify-center overflow-hidden cursor-pointer rounded-sm"
                  onClick={() => openLightbox(idx + 1)}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : extras.length === 1 ? (
          <div className="grid grid-cols-[55%_45%] gap-2 items-start">
            <div
              className="bg-[#f5f5f5] aspect-square flex items-center justify-center p-8 cursor-pointer rounded-sm"
              onClick={() => openLightbox(0)}
            >
              {mainImg.data ? (
                <Image
                  alt={mainImg.alt}
                  data={mainImg.data}
                  aspectRatio="1/1"
                  className="w-full h-full object-contain"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              ) : (
                <img
                  src={mainImg.url}
                  alt={mainImg.alt}
                  className="w-full h-full object-contain"
                  loading="eager"
                />
              )}
            </div>
            <div
              className="bg-white aspect-square flex items-center justify-center overflow-hidden cursor-pointer rounded-sm"
              onClick={() => openLightbox(1)}
            >
              <img
                src={extras[0].url}
                alt={extras[0].alt}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
          </div>
        ) : (
          <div
            className="bg-[#f5f5f5] aspect-square flex items-center justify-center p-8 cursor-pointer rounded-sm"
            onClick={() => openLightbox(0)}
          >
            {mainImg.data ? (
              <Image
                alt={mainImg.alt}
                data={mainImg.data}
                aspectRatio="1/1"
                className="w-full h-full object-contain"
                sizes="(min-width: 768px) 60vw, 100vw"
              />
            ) : (
              <img
                src={mainImg.url}
                alt={mainImg.alt}
                className="w-full h-full object-contain"
                loading="eager"
              />
            )}
          </div>
        )}
      </div>

      {/* Lightbox overlay */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#f5f5f5] flex items-center justify-center cursor-pointer"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-black"
            onClick={closeLightbox}
            type="button"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {allImages.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-black hover:scale-110 transition-transform"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
                }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-black hover:scale-110 transition-transform"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev + 1) % allImages.length);
                }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          <img
            src={allImages[lightboxIndex]?.url}
            alt={allImages[lightboxIndex]?.alt}
            className="max-w-[90vw] max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

function buildImageList(selectedImage, productImages) {
  const list = [];
  const seenUrls = new Set();

  if (selectedImage?.url) {
    list.push({
      url: selectedImage.url,
      alt: selectedImage.altText || 'Product Image',
      data: selectedImage,
    });
    seenUrls.add(selectedImage.url);
  }

  if (Array.isArray(productImages)) {
    for (const img of productImages) {
      const url = img?.url || img?.node?.url;
      const alt = img?.altText || img?.node?.altText || '';
      if (url && !seenUrls.has(url)) {
        list.push({url, alt, data: null});
        seenUrls.add(url);
      }
    }
  }

  return list;
}

/** @typedef {import('storefrontapi.generated').ProductVariantFragment} ProductVariantFragment */
