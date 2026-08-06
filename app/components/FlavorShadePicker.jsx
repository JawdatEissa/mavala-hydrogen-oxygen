import {getTintedLipBalmFlavorLabel} from '~/data/tinted-lip-balm-flavors.js';
import {PdpColorSwatchDot} from '~/components/PdpColorSwatchDot';

/**
 * Tinted lip balm flavor swatches — same PDP section order/styling as nail-polish shades.
 *
 * @param {{
 *   flavors: Array<{name: string; nameFr?: string; inStock?: boolean}>;
 *   flavorColors: Record<string, string>;
 *   selectedFlavor: string | null;
 *   onSelectFlavor: (name: string) => void;
 *   lang?: 'en' | 'fr';
 * }} props
 */
export function FlavorShadePicker({
  flavors,
  flavorColors,
  selectedFlavor,
  onSelectFlavor,
  lang = 'en',
}) {
  const t = (en, fr) => (lang === 'fr' ? fr : en);
  const flavorLabel = (name) =>
    lang === 'fr'
      ? flavors.find((f) => f.name === name)?.nameFr ||
        getTintedLipBalmFlavorLabel(name, 'fr')
      : name;

  const inStockFlavors = flavors.filter((f) => f.inStock !== false);
  const selectedLabel = selectedFlavor
    ? flavorLabel(selectedFlavor).toUpperCase()
    : '';
  const selectedHex = selectedFlavor
    ? flavorColors[selectedFlavor] || '#f5f5f5'
    : '#f5f5f5';

  return (
    <div className="mb-4">
      <div className="mb-3">
        <h3 className="font-['Archivo'] text-[13px] font-semibold text-[#333] uppercase tracking-wider mb-3">
          {t('In-stock shades', 'Teintes en stock')}
        </h3>
        <div className="flex flex-wrap gap-2.5 mb-3">
          {inStockFlavors.length > 0 ? (
            inStockFlavors.map((flavor) => {
              const hex = flavorColors[flavor.name] || '#f5f5f5';
              const isSelected = selectedFlavor === flavor.name;
              const label = flavorLabel(flavor.name);
              return (
                <button
                  key={flavor.name}
                  type="button"
                  onClick={() => onSelectFlavor(flavor.name)}
                  className="group m-0 flex cursor-pointer flex-col items-center appearance-none border-0 bg-transparent p-1 shadow-none focus:outline-none"
                  title={label}
                  aria-pressed={isSelected}
                >
                  <PdpColorSwatchDot
                    hex={hex}
                    isSelected={isSelected}
                  />
                  <span className="text-[10px] font-['Archivo'] text-[#5c666f]">
                    {label}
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

        {selectedFlavor ? (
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
