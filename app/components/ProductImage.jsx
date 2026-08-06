import {Image} from '@shopify/hydrogen';
import {useEffect, useRef, useState} from 'react';

/**
 * @param {{
 *   image: ProductVariantFragment['image'] | Record<string, unknown> | null;
 *   images?: Array<{url: string; altText?: string | null; id?: string; width?: number; height?: number}>;
 *   productHandle?: string;
 *   shadeGreySecondaries?: boolean;
 *   plainSecondaryBackground?: boolean;
 * }}
 */
export function ProductImage({
  image,
  images,
  productHandle = '',
  shadeGreySecondaries = false,
  plainSecondaryBackground = false,
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  /** Axis-lock refs — synchronous per gesture; state would lag and leak dragOffset. */
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const swipeAxis = useRef(null); // 'x' | 'y' | null
  const touchEndX = useRef(null);
  const AXIS_LOCK_THRESHOLD = 10;

  const allImages = buildImageList(image, images);
  /** Desktop grid never shows more than main + 2 extras; mobile/lightbox must match. */
  const PDP_MAX_IMAGES = 3;
  const displayImages = allImages.slice(0, PDP_MAX_IMAGES);
  const slug = String(productHandle || '');

  const openLightbox = (idx) => {
    setLightboxIndex(idx);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const hasImages = displayImages.length > 0;
  const mainImg = hasImages ? displayImages[0] : null;
  const extras = hasImages ? displayImages.slice(1) : [];
  const minSwipeDistance = 50;

  const isScientifique1 = slug === 'mavala-scientifique-1';
  const isScientifiqueK = slug === 'mavala-scientifique-k';
  const isMavadrySpray = slug === 'mavadry-spray';
  const isMavalaStop = slug === 'mavala-stop';
  const isNailactan =
    slug === 'nailactan-1' || slug === 'nailactan-jar';
  const isNailWhiteCrayon = slug === 'nail-white-crayon';
  const isTintedLipBalm = slug === 'tinted-lip-balm';
  const isMavalaLipstick = slug === 'mavala-lipstick';
  const isShadeCollection =
    slug.endsWith('-shades') ||
    slug.endsWith('-colors') ||
    isTintedLipBalm ||
    isMavalaLipstick;
  const isBioColors = slug.includes('bio-colors');
  const isDoubleLash = slug === 'double-lash';
  const blendWhiteBgPrimary = slug === 'lightening-nail-scrub';

  const useSpecialGridLayout =
    isMavalaStop ||
    isScientifique1 ||
    isScientifiqueK ||
    isNailactan ||
    isShadeCollection;

  const collectionWhiteMain = collectionProductWhiteMainBg(slug);

  const mainGreyBg =
    collectionWhiteMain || isNailWhiteCrayon ? 'bg-white' : 'bg-[#f5f5f5]';

  const renderPicture = (item, opts = {}) => {
    const {
      className = '',
      sizes = '(min-width: 768px) 36vw, 100vw',
      loading = 'lazy',
      style,
    } = opts;
    if (item.data) {
      return (
        <Image
          alt={item.alt}
          data={item.data}
          aspectRatio="1/1"
          className={
            className + (blendWhiteBgPrimary ? ' mix-blend-multiply' : '')
          }
          sizes={sizes}
          style={style}
        />
      );
    }
    return (
      <img
        src={item.url}
        alt={item.alt}
        className={className + (blendWhiteBgPrimary ? ' mix-blend-multiply' : '')}
        loading={loading}
        style={style}
      />
    );
  };

  const secondaryStandardClass = 'w-full h-full object-cover';

  const secondarySpecialClassName = (idx) => {
    if (isBioColors && idx === 1) {
      return 'block w-full h-full object-contain border-none outline-none';
    }
    if (isBioColors) {
      return 'block w-full h-full object-cover object-top border-none outline-none';
    }
    if (isShadeCollection) {
      return 'block w-full h-full object-cover object-top border-none outline-none';
    }
    return 'block w-full object-contain border-none outline-none';
  };

  const secondaryContainerBg = (imageIndex) => {
    if (plainSecondaryBackground && imageIndex >= 1) return 'bg-white';
    // Match listing tiles: default to subtle grey for secondary wells.
    // Keep existing special cases that already required grey.
    if (shadeGreySecondaries && imageIndex >= 1) return 'bg-[#f5f5f5]';
    if (isMavadrySpray && imageIndex === 2) return 'bg-[#f5f5f5]';
    if (isBioColors && imageIndex === 2) return 'bg-[#f5f5f5]';
    return 'bg-[#f5f5f5]';
  };

  const secondaryImageStyle = (idx) => {
    if (isDoubleLash && idx > 0) {
      return {
        imageRendering: '-webkit-optimize-contrast',
        objectPosition: 'center 5%',
      };
    }
    return {imageRendering: '-webkit-optimize-contrast'};
  };

  const onTouchStart = (e) => {
    const t = e.targetTouches[0];
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
    swipeAxis.current = null;
    touchEndX.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const onTouchMove = (e) => {
    const t = e.targetTouches[0];
    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;

    if (swipeAxis.current === null) {
      if (
        Math.abs(dx) < AXIS_LOCK_THRESHOLD &&
        Math.abs(dy) < AXIS_LOCK_THRESHOLD
      ) {
        return;
      }
      swipeAxis.current = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (swipeAxis.current === 'x') setIsDragging(true);
    }

    if (swipeAxis.current === 'y') return;

    touchEndX.current = t.clientX;
    const atStart = currentIndex === 0 && dx > 0;
    const atEnd =
      currentIndex === displayImages.length - 1 && dx < 0;
    setDragOffset(atStart || atEnd ? dx * 0.3 : dx);
  };

  const onTouchEnd = (e) => {
    if (swipeAxis.current === 'x') {
      const endX =
        e.changedTouches[0]?.clientX ??
        touchEndX.current ??
        touchStartX.current;
      const distance = touchStartX.current - endX;
      if (distance > minSwipeDistance) {
        setCurrentIndex((i) =>
          i < displayImages.length - 1 ? i + 1 : i,
        );
      } else if (distance < -minSwipeDistance) {
        setCurrentIndex((i) => (i > 0 ? i - 1 : i));
      }
    }
    setDragOffset(0);
    setIsDragging(false);
    swipeAxis.current = null;
    touchEndX.current = null;
  };

  const progressWidth =
    displayImages.length > 1
      ? ((currentIndex + 1) / displayImages.length) * 100
      : 100;

  useEffect(() => {
    setCurrentIndex(0);
  }, [mainImg?.url, displayImages.length]);

  const onKeyActivate = (e, idx) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(idx);
    }
  };

  if (!hasImages) {
    return (
      <div className="bg-[#f5f5f5] aspect-square flex items-center justify-center rounded-sm">
        <span className="text-gray-400 text-sm font-['Archivo']">
          No image available
        </span>
      </div>
    );
  }

  return (
    <div className="product-gallery">
      {/* Mobile: swipeable gallery with progress bar */}
      <div className="md:hidden">
        <div
          className="relative overflow-hidden touch-pan-y gallery-swipe-container"
          style={{touchAction: 'pan-y'}}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex"
            style={{
              transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
              transition: isDragging ? 'none' : 'transform 0.3s ease-out',
            }}
          >
            {displayImages.map((img, idx) => {
              const isPrimary = idx === 0;
              const isNailWhiteCrayonPrimary =
                isNailWhiteCrayon && isPrimary;
              const imageBg = isNailWhiteCrayonPrimary
                ? 'bg-white'
                : isPrimary
                  ? mainGreyBg
                  : 'bg-[#f5f5f5]';
              const imageClass = isNailWhiteCrayonPrimary
                ? 'w-full h-full object-cover'
                : isPrimary && isMavalaLipstick
                  ? 'block w-full h-auto object-contain object-bottom border-none outline-none'
                  : isPrimary
                    ? `max-w-full max-h-full object-contain${blendWhiteBgPrimary ? ' mix-blend-multiply' : ''}`
                    : 'w-full h-full object-cover';
              const imageStyle = isPrimary
                ? isScientifiqueK
                  ? {
                      transform: 'scale(0.8)',
                      imageRendering: '-webkit-optimize-contrast',
                    }
                  : {imageRendering: '-webkit-optimize-contrast'}
                : secondaryImageStyle(idx);
              return (
                <div
                  key={img.url || idx}
                  className={`flex-shrink-0 w-full ${
                    isPrimary && isMavalaLipstick
                      ? 'aspect-[40/41] overflow-hidden'
                      : 'aspect-square'
                  } flex ${
                    isPrimary && isMavalaLipstick
                      ? 'items-end'
                      : 'items-center'
                  } justify-center ${imageBg}`}
                  onClick={() => openLightbox(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => onKeyActivate(e, idx)}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    className={imageClass}
                    style={imageStyle}
                    draggable={false}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {displayImages.length > 1 && (
          <div className="h-1 bg-gray-200">
            <div
              className="h-full bg-black transition-all duration-300"
              style={{width: `${progressWidth}%`}}
            />
          </div>
        )}
      </div>

      {/* Desktop */}
      <div className="hidden md:block">
        {extras.length >= 2 && useSpecialGridLayout ? (
          <div className="grid md:grid-cols-[60%_40%] gap-2">
            <div
              className={`${mainGreyBg} border-none outline-none shadow-none cursor-pointer hover:opacity-95 transition-opacity overflow-hidden`}
              onClick={() => openLightbox(0)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => onKeyActivate(e, 0)}
            >
              {renderPicture(mainImg, {
                className: 'block w-full object-contain border-none outline-none',
                sizes: '(min-width: 768px) 36vw, 100vw',
                loading: 'eager',
                style: {
                  imageRendering: '-webkit-optimize-contrast',
                  maxHeight: '775px',
                  transform: isScientifiqueK ? 'scale(0.8)' : undefined,
                },
              })}
            </div>
            <div
              className={`flex flex-col gap-2 ${
                isBioColors ? 'max-h-[710px]' : ''
              }`}
            >
              {extras.slice(0, 2).map((img, idx) => (
                <div
                  key={img.url || idx}
                  className={`${secondaryContainerBg(
                    idx + 1,
                  )} border-none outline-none shadow-none cursor-pointer hover:opacity-95 transition-opacity overflow-hidden ${
                    isBioColors ? 'flex-1 min-h-0' : ''
                  }`}
                  onClick={() => openLightbox(idx + 1)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => onKeyActivate(e, idx + 1)}
                  style={
                    isShadeCollection && !isBioColors
                      ? {maxHeight: '589px'}
                      : undefined
                  }
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    className={secondarySpecialClassName(idx)}
                    style={secondaryImageStyle(idx + 1)}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : extras.length >= 2 ? (
          <div
            className="grid grid-cols-[60%_40%] grid-rows-2 items-stretch gap-2"
            style={{maxHeight: isNailWhiteCrayon || isDoubleLash || isMavadrySpray ? '900px' : '700px'}}
          >
            <div
              className={`row-span-2 ${mainGreyBg} ${isNailWhiteCrayon ? '' : 'flex items-center justify-center p-8'} cursor-pointer overflow-hidden hover:opacity-95 transition-opacity h-full`}
              onClick={() => openLightbox(0)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => onKeyActivate(e, 0)}
            >
              {renderPicture(mainImg, {
                className: isNailWhiteCrayon
                  ? 'block w-full h-full object-cover border-none outline-none'
                  : 'w-full h-full object-contain',
                sizes: '(min-width: 768px) 36vw, 100vw',
                loading: 'eager',
                style:
                  isDoubleLash ?
                    {
                      transform: 'scale(1.1) translateY(-15%)',
                      imageRendering: '-webkit-optimize-contrast',
                    }
                  : {imageRendering: '-webkit-optimize-contrast'},
              })}
            </div>
            {extras.slice(0, 2).map((img, idx) => (
              <div
                key={img.url || idx}
                className={`${secondaryContainerBg(
                  idx + 1,
                )} overflow-hidden cursor-pointer hover:opacity-95 transition-opacity`}
                onClick={() => openLightbox(idx + 1)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => onKeyActivate(e, idx + 1)}
              >
                <img
                  src={img.url}
                  alt={img.alt}
                  className={secondaryStandardClass}
                  style={secondaryImageStyle(idx + 1)}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ) : extras.length === 1 ? (
          <div className="grid grid-cols-[55%_45%] gap-2 items-start">
            <div
              className={`${mainGreyBg} flex items-center justify-center p-8 cursor-pointer overflow-hidden hover:opacity-95 transition-opacity`}
              style={{aspectRatio: '4/5'}}
              onClick={() => openLightbox(0)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => onKeyActivate(e, 0)}
            >
              {renderPicture(mainImg, {
                className: isBioColors ?
                    'w-full h-full object-cover'
                  : 'w-full h-full object-contain',
                sizes: '(min-width: 768px) 33vw, 100vw',
                loading: 'eager',
              })}
            </div>
            <div
              className={`${secondaryContainerBg(1)} overflow-hidden cursor-pointer hover:opacity-95 transition-opacity`}
              style={{aspectRatio: '4/5'}}
              onClick={() => openLightbox(1)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => onKeyActivate(e, 1)}
            >
              <img
                src={extras[0].url}
                alt={extras[0].alt}
                className={
                  isBioColors ?
                    'w-full h-full object-cover'
                  : 'w-full h-full object-cover'
                }
                style={
                  isBioColors ? undefined : {aspectRatio: '4/5'}
                }
                loading="lazy"
              />
            </div>
          </div>
        ) : (
          <div
            className={`${mainGreyBg} flex ${
              isMavalaLipstick ? 'items-end' : 'items-center'
            } justify-center ${
              isMavalaLipstick
                ? 'px-6 pb-4 pt-0 overflow-hidden'
                : 'p-8'
            } cursor-pointer hover:opacity-95 transition-opacity`}
            style={{aspectRatio: isMavalaLipstick ? '40/41' : '4/5'}}
            onClick={() => openLightbox(0)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => onKeyActivate(e, 0)}
          >
            {renderPicture(mainImg, {
              className:
                isMavalaLipstick
                  ? 'block w-full h-auto object-contain object-bottom border-none outline-none'
                  : isBioColors
                    ? 'w-full h-full object-cover'
                    : 'w-full h-full object-contain',
              sizes: '(min-width: 768px) 60vw, 100vw',
              loading: 'eager',
            })}
          </div>
        )}
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#f5f5f5] flex items-center justify-center cursor-pointer"
          onClick={closeLightbox}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              closeLightbox();
            }
          }}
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

          {displayImages.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-lg text-black hover:scale-110 transition-transform"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (prev) =>
                      (prev - 1 + displayImages.length) % displayImages.length,
                  );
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
                  setLightboxIndex(
                    (prev) => (prev + 1) % displayImages.length,
                  );
                }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          <button
            type="button"
            className="cursor-default"
            onClick={(e) => e.stopPropagation()}
            aria-label="Lightbox image"
          >
            <img
              src={displayImages[lightboxIndex]?.url}
              alt={displayImages[lightboxIndex]?.alt}
              className="max-w-[90vw] max-h-[85vh] object-contain"
            />
          </button>
        </div>
      )}
    </div>
  );
}

function collectionProductWhiteMainBg(slug) {
  const markers = [
    'pop-wave',
    'neo-nudes',
    'terra-topia',
    'yummy',
    'whisper',
    'timeless',
    'color-block',
    'digital-art',
    'bio-colors',
    'tandem',
    'delight',
    'sofuture',
    'prismatic',
    'color-vibe',
    'iconic',
    'bubble-gum',
    'cyber-chic',
    'blush-colors',
    'new-look',
    'cosmic',
  ];
  return markers.some((m) => slug.includes(m));
}

/**
 * Use Hydrogen <Image> only for Storefront image nodes with dimensions (CDN).
 * @param {Record<string, unknown> | null | undefined} img
 */
function isShopifyImageNode(img) {
  return (
    img &&
    typeof img.url === 'string' &&
    typeof img.width === 'number' &&
    typeof img.height === 'number' &&
    img.width > 0 &&
    img.height > 0
  );
}

function buildImageList(selectedImage, productImages) {
  const list = [];
  const seenUrls = new Set();

  if (selectedImage?.url) {
    list.push({
      url: selectedImage.url,
      alt: selectedImage.altText || 'Product Image',
      data: isShopifyImageNode(selectedImage) ? selectedImage : null,
    });
    seenUrls.add(selectedImage.url);
  }

  if (Array.isArray(productImages)) {
    for (const img of productImages) {
      const url = img?.url || img?.node?.url;
      const alt = img?.altText || img?.node?.altText || '';
      if (url && !seenUrls.has(url)) {
        list.push({
          url,
          alt,
          data: isShopifyImageNode(img) ? img : null,
        });
        seenUrls.add(url);
      }
    }
  }

  return list;
}

/** @typedef {import('storefrontapi.generated').ProductVariantFragment} ProductVariantFragment */
