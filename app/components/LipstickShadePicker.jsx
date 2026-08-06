import {getMavalaLipstickShadeLabel} from '~/data/mavala-lipstick-shades.js';
import {PdpColorSwatchDot} from '~/components/PdpColorSwatchDot';

/**
 * Mavala Lipstick shade swatches — mirrors nail-polish PDP layout (shade numbers + selected name).
 *
 * @param {{
 *   shades: Array<{
 *     name: string;
 *     shadeNumber?: string;
 *     displayName?: string;
 *     nameFr?: string;
 *     inStock?: boolean;
 *   }>;
 *   shadeColors: Record<string, string>;
 *   selectedShade: string | null;
 *   onSelectShade: (name: string) => void;
 *   lang?: 'en' | 'fr';
 * }} props
 */
export function LipstickShadePicker({
  shades,
  shadeColors,
  selectedShade,
  onSelectShade,
  lang = 'en',
}) {
  const t = (en, fr) => (lang === 'fr' ? fr : en);
  const shadeLabel = (name) =>
    lang === 'fr'
      ? shades.find((s) => s.name === name)?.nameFr ||
        getMavalaLipstickShadeLabel(name, 'fr')
      : shades.find((s) => s.name === name)?.displayName ||
        getMavalaLipstickShadeLabel(name, 'en');

  const inStockShades = shades.filter((s) => s.inStock !== false);
  const selectedLabel = selectedShade
    ? shadeLabel(selectedShade).toUpperCase()
    : '';
  const selectedHex = selectedShade
    ? shadeColors[selectedShade] || '#f5f5f5'
    : '#f5f5f5';

  return (
    <div className="mb-4">
      <div className="mb-3">
        <h3 className="font-['Archivo'] text-[13px] font-semibold text-[#333] uppercase tracking-wider mb-3">
          {t('Favorite Shades', 'Teintes favorites')}
        </h3>
        <div className="flex flex-wrap gap-2.5 mb-3">
          {inStockShades.length > 0 ? (
            inStockShades.map((shade) => {
              const hex = shadeColors[shade.name] || '#f5f5f5';
              const isSelected = selectedShade === shade.name;
              const shadeNumber = shade.shadeNumber || '';
              return (
                <button
                  key={shade.name}
                  type="button"
                  onClick={() => onSelectShade(shade.name)}
                  className="group m-0 flex cursor-pointer flex-col items-center appearance-none border-0 bg-transparent p-1 shadow-none focus:outline-none"
                  title={shadeLabel(shade.name)}
                  aria-pressed={isSelected}
                >
                  <PdpColorSwatchDot hex={hex} isSelected={isSelected} />
                  <span className="text-[10px] font-['Archivo'] text-[#5c666f]">
                    {shadeNumber}
                  </span>
                </button>
              );
            })
          ) : (
            <p className="text-sm font-['Archivo'] text-[#5c666f] max-w-md">
              {t(
                'No shades in stock right now.',
                'Aucune teinte en stock pour le moment.',
              )}
            </p>
          )}
        </div>

        {selectedShade ? (
          <>
            <hr className="border-t border-gray-200 mt-3 mb-2" />

            <div className="flex min-w-0 items-center justify-between gap-3 py-0.5">
              <h3 className="font-['Archivo'] text-[13px] font-semibold text-[#333] uppercase tracking-wider shrink-0">
                {t('Selected shade', 'Teinte sélectionnée')}
              </h3>
              <div className="flex min-w-0 items-center justify-end gap-2">
                <span className="truncate font-['Archivo'] text-[13px] font-semibold uppercase tracking-wider text-[#333]">
                  {selectedLabel}
                </span>
                <span
                  className="h-4 w-4 shrink-0 rounded-full border border-black/10"
                  style={{backgroundColor: selectedHex}}
                  aria-hidden
                />
              </div>
            </div>

            <hr className="border-t border-gray-200 mt-2 mb-3" />
          </>
        ) : null}
      </div>
    </div>
  );
}
