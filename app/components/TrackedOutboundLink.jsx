import {trackOutboundClickConversion} from '~/lib/googleAds';

/**
 * External link that records a Google Ads outbound-click conversion on click.
 */
export function TrackedOutboundLink({
  href,
  children,
  newTab = true,
  className,
  ...rest
}) {
  const handleClick = (e) => {
    e.preventDefault();
    trackOutboundClickConversion(() => {
      if (newTab) {
        window.open(href, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = href;
      }
    });
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noreferrer' : undefined}
      className={className}
      {...rest}
    >
      {children}
    </a>
  );
}
