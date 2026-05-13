import {useState, useEffect, useRef} from 'react';

/**
 * @param {{
 *   isOpen: boolean;
 *   onClose: () => void;
 *   shades: Array<{ name: string; image: string }>;
 *   selectedShade: string | null;
 *   onSelectShade: (shadeName: string) => void;
 *   shadeColors: Record<string, { hex: string; rgb: number[] }>;
 *   getShadeImage: (shade: { name: string; image: string }) => string;
 *   availableMainColors: Array<{ name: string }>;
 *   productTitle: string;
 *   colorMapping: {
 *     color_groups?: Record<string, string[]>;
 *     shade_details?: Array<{ name: string; image: string; color?: string; main_color?: string }>;
 *   } | null;
 * }} props
 */
export function ShadeDrawer({
  isOpen,
  onClose,
  shades,
  selectedShade,
  onSelectShade,
  shadeColors,
  getShadeImage,
  availableMainColors,
  productTitle: _productTitle,
  colorMapping,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColorFilter, setSelectedColorFilter] = useState(null);
  const [animationStage, setAnimationStage] = useState(0);
  const shadeListRef = useRef(null);
  const selectedShadeRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setAnimationStage(1);
      document.body.classList.add('shade-drawer-open');
      const expandTimer = setTimeout(() => {
        setAnimationStage(2);
      }, 250);
      return () => {
        clearTimeout(expandTimer);
        document.body.classList.remove('shade-drawer-open');
      };
    }
    setAnimationStage(0);
    document.body.classList.remove('shade-drawer-open');
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && selectedShade && colorMapping?.shade_details) {
      const shadeDetail = Array.isArray(colorMapping.shade_details)
        ? colorMapping.shade_details.find((s) => s.name === selectedShade)
        : undefined;
      const mainColor = shadeDetail?.main_color || shadeDetail?.color;
      if (mainColor) {
        setSelectedColorFilter(mainColor);
      }
    }
  }, [isOpen, selectedShade, colorMapping]);

  useEffect(() => {
    if (
      animationStage === 2 &&
      selectedShade &&
      selectedShadeRef.current &&
      shadeListRef.current
    ) {
      setTimeout(() => {
        selectedShadeRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 100);
    }
  }, [animationStage, selectedShade]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Reliable cross-browser scroll lock (including iOS Safari).
      // Saving scrollY and using position:fixed prevents rubber-band scroll
      // leakage; restoring scrollTo on cleanup avoids the visual jump.
      const scrollY = window.scrollY;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      window.dispatchEvent(new CustomEvent('shadeDrawerOpen'));

      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        window.scrollTo(0, scrollY);
        window.dispatchEvent(new CustomEvent('shadeDrawerClose'));
      };
    }

    window.dispatchEvent(new CustomEvent('shadeDrawerClose'));
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const getShadeColor = (shadeName) => {
    const normalizedName = shadeName
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .trim();

    if (shadeColors[shadeName]) {
      return shadeColors[shadeName].hex;
    }

    for (const [key, value] of Object.entries(shadeColors)) {
      const normalizedKey = key
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase()
        .trim();
      if (normalizedKey === normalizedName) {
        return value.hex;
      }
    }

    return '#9e1b32';
  };

  const getShadesForColor = (colorName) => {
    if (!colorMapping?.color_groups) return [];
    return colorMapping.color_groups[colorName] || [];
  };

  const filteredDrawerShades = shades.filter((shade) => {
    const matchesSearch = shade.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    let matchesColor = true;
    if (selectedColorFilter && colorMapping?.color_groups) {
      const shadesInColor = getShadesForColor(selectedColorFilter);
      matchesColor = shadesInColor.includes(shade.name);
    }

    return matchesSearch && matchesColor;
  });

  const previewShade = selectedShade
    ? shades.find((s) => s.name === selectedShade)
    : filteredDrawerShades[0];

  if (!isOpen && animationStage === 0) return null;

  const getColorClass = (name) => {
    const colorMap = {
      Pink: 'bg-pink-400',
      Red: 'bg-red-600',
      Nude: 'bg-amber-200',
      Orange: 'bg-orange-500',
      Purple: 'bg-purple-500',
      Brown: 'bg-amber-800',
      Blue: 'bg-blue-500',
      Green: 'bg-green-600',
      White: 'bg-white border border-gray-300',
      Transparent: 'bg-transparent border border-gray-300',
      Gray: 'bg-gray-500',
      Grey: 'bg-gray-500',
      Black: 'bg-black',
      Yellow: 'bg-yellow-400',
      Gold: 'bg-yellow-500',
      Golden: 'bg-yellow-500',
      Silver: 'bg-gray-300',
    };
    return colorMap[name] || 'bg-gray-400';
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-[10020] ${
          animationStage >= 1
            ? 'bg-black/40 backdrop-blur-[2px]'
            : 'bg-transparent pointer-events-none'
        }`}
        style={{
          transition:
            animationStage >= 1
              ? 'background-color 0.35s ease-out, backdrop-filter 0.35s ease-out'
              : 'background-color 0.15s ease-in, backdrop-filter 0.15s ease-in',
        }}
        onClick={onClose}
        role="presentation"
      />

      <div
        className="fixed top-0 right-0 h-full z-[10030] flex flex-col overflow-hidden rounded-l-2xl bg-white shadow-2xl ring-1 ring-black/5"
        style={{
          transform: animationStage === 0 ? 'translateX(100%)' : 'translateX(0)',
          width:
            animationStage === 0
              ? '0px'
              : animationStage === 1
                ? '320px'
                : 'min(900px, 100%)',
          transition:
            animationStage >= 1
              ? 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1), width 0.35s cubic-bezier(0.32, 0.72, 0, 1)'
              : 'transform 0.2s ease-in, width 0.15s ease-in',
        }}
      >
        <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-4">
          <div
            className="flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden rounded-full border border-gray-200 bg-gray-50/90 px-4 py-2.5 shadow-sm"
            style={{
              opacity: animationStage === 2 ? 1 : 0,
              maxWidth: animationStage === 2 ? '100%' : '0px',
              transition:
                animationStage >= 1
                  ? 'opacity 0.25s ease-out 0.1s, max-width 0.25s ease-out'
                  : 'opacity 0.1s ease-in, max-width 0.1s ease-in',
            }}
          >
            <svg
              className="h-5 w-5 flex-shrink-0 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="search"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoComplete="off"
              className="min-w-0 flex-1 border-0 bg-transparent font-['Archivo'] text-base text-gray-900 outline-none placeholder:text-gray-400 focus:ring-0"
            />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="ml-auto flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
          >
            <svg
              className="w-6 h-6 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div
          className="overflow-hidden border-b border-gray-100 bg-white"
          style={{
            maxHeight: animationStage === 2 ? '180px' : '0px',
            opacity: animationStage === 2 ? 1 : 0,
            paddingTop: animationStage === 2 ? '0.75rem' : '0',
            paddingBottom: animationStage === 2 ? '0.75rem' : '0',
            paddingLeft: animationStage === 2 ? '1rem' : '0',
            paddingRight: animationStage === 2 ? '1rem' : '0',
            transition:
              animationStage >= 1
                ? 'max-height 0.25s cubic-bezier(0.32, 0.72, 0, 1) 0.05s, opacity 0.2s ease-out 0.1s, padding 0.2s ease-out'
                : 'max-height 0.1s ease-in, opacity 0.1s ease-in, padding 0.1s ease-in',
          }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedColorFilter(null)}
              className={`font-['Archivo'] text-xs whitespace-nowrap rounded-full border px-3 py-2 transition-all shadow-sm ${
                selectedColorFilter === null
                  ? 'border-transparent bg-gray-900 text-white ring-2 ring-gray-900 ring-offset-1'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900'
              }`}
            >
              See all
            </button>
            {availableMainColors.map((color) => (
              <button
                type="button"
                key={color.name}
                onClick={() =>
                  setSelectedColorFilter(
                    selectedColorFilter === color.name ? null : color.name,
                  )
                }
                className={`flex items-center gap-2 rounded-full border px-3 py-2 font-['Archivo'] text-xs whitespace-nowrap transition-all shadow-sm ${
                  selectedColorFilter === color.name
                    ? 'border-transparent bg-gray-900 text-white ring-2 ring-gray-900 ring-offset-1'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900'
                }`}
              >
                <span
                  className={`h-3 w-3 flex-shrink-0 rounded-full ${getColorClass(color.name)}`}
                />
                {color.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          <div
            className="flex items-center justify-center overflow-hidden bg-[#f6f6f6]"
            style={{
              flex: animationStage === 2 ? '1 1 60%' : '0',
              minWidth: animationStage === 2 ? '200px' : '0',
              padding: animationStage === 2 ? '1.25rem' : '0',
              opacity: animationStage === 2 ? 1 : 0,
              transition:
                animationStage >= 1
                  ? 'flex 0.3s cubic-bezier(0.32, 0.72, 0, 1), min-width 0.25s ease-out, padding 0.25s ease-out, opacity 0.25s ease-out 0.05s'
                  : 'flex 0.1s ease-in, min-width 0.1s ease-in, padding 0.1s ease-in, opacity 0.1s ease-in',
            }}
          >
            {previewShade && getShadeImage(previewShade) ? (
              <img
                src={getShadeImage(previewShade)}
                alt={previewShade.name}
                className="h-full w-full max-h-[min(70vh,520px)] object-contain drop-shadow-sm"
                style={{
                  maxHeight: '100%',
                  transform: animationStage === 2 ? 'scale(1)' : 'scale(0.9)',
                  opacity: animationStage === 2 ? 1 : 0,
                  transition:
                    animationStage >= 1
                      ? 'transform 0.3s cubic-bezier(0.32, 0.72, 0, 1) 0.1s, opacity 0.25s ease-out 0.15s'
                      : 'transform 0.1s ease-in, opacity 0.1s ease-in',
                }}
              />
            ) : null}
          </div>

          <div
            ref={shadeListRef}
            className="flex-shrink-0 overflow-y-auto border-l border-gray-100 bg-white"
            style={{
              overscrollBehaviorY: 'contain',
              width: animationStage >= 1 ? 'min(280px, 55%)' : '0px',
              opacity: animationStage >= 1 ? 1 : 0,
              transition:
                animationStage >= 1
                  ? 'width 0.25s cubic-bezier(0.32, 0.72, 0, 1), opacity 0.2s ease-out'
                  : 'width 0.15s ease-in, opacity 0.1s ease-in',
            }}
          >
            <div className="space-y-1 p-3">
              {filteredDrawerShades.map((shade, index) => (
                <button
                  type="button"
                  key={shade.name}
                  ref={selectedShade === shade.name ? selectedShadeRef : null}
                  onClick={() => {
                    onSelectShade(shade.name);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                    selectedShade === shade.name
                      ? 'border-gray-900 bg-gray-100 hover:bg-gray-200'
                      : 'border-transparent bg-white hover:bg-gray-100'
                  }`}
                  style={{
                    opacity: animationStage >= 1 ? 1 : 0,
                    transform:
                      animationStage >= 1 ? 'translateX(0)' : 'translateX(16px)',
                    transition:
                      animationStage >= 1
                        ? `opacity 0.2s ease-out ${Math.min(index * 20, 200) + 50}ms, transform 0.25s cubic-bezier(0.32, 0.72, 0, 1) ${Math.min(index * 20, 200) + 50}ms`
                        : 'opacity 0.1s ease-in, transform 0.1s ease-in',
                  }}
                >
                  <div
                    className={`h-10 w-10 flex-shrink-0 rounded-full ${
                      selectedShade === shade.name
                        ? 'ring-2 ring-black/80 ring-offset-1'
                        : 'ring-1 ring-gray-200/80'
                    }`}
                    style={{
                      backgroundColor: getShadeColor(shade.name),
                      transform:
                        selectedShade === shade.name ? 'scale(1.02)' : 'scale(1)',
                      transition: 'transform 0.2s ease-out',
                    }}
                  />
                  <span
                    className={`min-w-0 flex-1 truncate font-['Archivo'] text-sm ${
                      selectedShade === shade.name
                        ? 'font-medium text-gray-900'
                        : 'text-gray-600'
                    }`}
                  >
                    {shade.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
