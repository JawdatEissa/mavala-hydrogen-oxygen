/**
 * Circular color dot with mavala.com-style concentric ring states (box-shadow halo, no layout shift).
 * Parent button must include the `group` class for hover/focus ring behavior.
 *
 * @param {{
 *   hex: string;
 *   isSelected?: boolean;
 *   className?: string;
 * }} props
 */
export function PdpColorSwatchDot({hex, isSelected = false, className = ''}) {
  return (
    <div
      className={`pdp-swatch-dot ${isSelected ? 'pdp-swatch-dot--selected' : ''} ${className}`.trim()}
      style={{backgroundColor: hex || '#f5f5f5'}}
      aria-hidden
    />
  );
}
