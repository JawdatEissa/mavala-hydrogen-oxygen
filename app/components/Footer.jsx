import {Link} from 'react-router';
import {LanguageToggle} from '~/components/LanguageToggle';
import {TrackedOutboundLink} from '~/components/TrackedOutboundLink';
import {
  GIFT_BADGE_EN,
  GIFT_BADGE_FR,
  SHIPPING_FREE_BADGE_EN,
  SHIPPING_FREE_BADGE_FR,
} from '~/config/shipping';
import {useT, useLocalePath} from '~/lib/useLocale';

/**
 * Remix-aligned marketing footer (static links + trust strip).
 */
export function Footer() {
  const t = useT();
  const lp = useLocalePath();
  return (
    <footer className="bg-[#f6f3ef] text-gray-900">
      <div className="bg-white border-b border-gray-200 py-8 md:py-10">
        <div className="max-w-5xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-center">
          <div className="flex flex-col items-center gap-2">
            <h3 className="font-['Archivo'] text-[15px] font-semibold uppercase tracking-[1px] leading-[19px] text-[#5d676f]">
              {t('Independent Swiss Laboratory', 'Laboratoire suisse indépendant')}
            </h3>
            <p className="text-gray-700 text-[15px] font-light">
              {t('Family business since 1959.', 'Entreprise familiale depuis 1959.')}
            </p>
            <Link
              to="/about"
              className="font-['Archivo'] text-[15px] text-[#ae1932] font-normal underline underline-offset-4"
            >
              {t('Find out more', 'En savoir plus')}
            </Link>
          </div>
          <div className="flex flex-col items-center gap-2">
            <h3 className="font-['Archivo'] text-[15px] font-semibold uppercase tracking-[1px] leading-[19px] text-[#5d676f]">
              {t('Available Internationally', 'Disponible à l\u2019international')}
            </h3>
            <p className="text-gray-700 text-[15px] font-light">
              {t(
                'Find MAVALA products online through our worldwide stores.',
                'Trouvez les produits MAVALA en ligne dans nos boutiques à travers le monde.',
              )}
            </p>
            <Link
              to="/where-to-buy"
              className="font-['Archivo'] text-[15px] text-[#ae1932] font-normal underline underline-offset-4"
            >
              {t('Where to buy', 'Où acheter')}
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-10 md:pt-12">
        <div className="flex flex-wrap justify-center gap-6 text-[16px] font-['Archivo'] font-normal tracking-[0.2px]">
          <Link to="/about" className="hover:text-[#ae1932]">
            {t('About', 'À propos')}
          </Link>
          <Link to={lp('/shipping-info')} className="hover:text-[#ae1932]">
            {t('Shipping & returns', 'Livraison et retours')}
          </Link>
          <Link to={lp('/privacy-policy')} className="hover:text-[#ae1932]">
            {t('Privacy', 'Confidentialité')}
          </Link>
          <Link to={lp('/terms-and-conditions')} className="hover:text-[#ae1932]">
            {t('Terms & conditions', 'Conditions d\u2019utilisation')}
          </Link>
          <TrackedOutboundLink
            href="https://www.mavala.com/pages/mavala-world"
            className="hover:text-[#ae1932]"
          >
            Mavala World
          </TrackedOutboundLink>
        </div>
        {/* French legal links — Bill 96 compliance */}
        <div className="flex flex-wrap justify-center gap-4 text-[13px] font-['Archivo'] text-gray-500 tracking-[0.2px] mt-3">
          <Link to="/fr-ca/shipping-info" className="hover:text-[#ae1932]">
            Livraison &amp; retours
          </Link>
          <span className="text-gray-300">·</span>
          <Link to="/fr-ca/privacy-policy" className="hover:text-[#ae1932]">
            Confidentialité
          </Link>
          <span className="text-gray-300">·</span>
          <Link to="/fr-ca/terms-and-conditions" className="hover:text-[#ae1932]">
            Conditions d&apos;utilisation
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-6 flex justify-center gap-5">
        <TrackedOutboundLink
          href="https://www.instagram.com/mavala.canada/"
          aria-label="MAVALA Canada on Instagram"
          className="text-gray-600 hover:text-[#ae1932] transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.25-2.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"/>
          </svg>
        </TrackedOutboundLink>
        <TrackedOutboundLink
          href="https://www.facebook.com/mavalacanada/"
          aria-label="MAVALA Canada on Facebook"
          className="text-gray-600 hover:text-[#ae1932] transition-colors"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12Z"/>
          </svg>
        </TrackedOutboundLink>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-6 flex justify-center">
        <LanguageToggle className="scale-110" />
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-6 text-center text-[16px] font-['Archivo']">
        {t('Need help? Contact us on', 'Besoin d\u2019aide\u00a0? Contactez-nous au')}{' '}
        <a href="tel:+12362466090" className="text-[#ae1932] hover:underline">
          +1 236 246 6090
        </a>{' '}
        {t('or', 'ou')}{' '}
        <a
          href="mailto:info@mavala-canada.ca"
          className="text-[#ae1932] hover:underline font-semibold tracking-wide"
        >
          {t('Contact Us', 'Nous joindre')}
        </a>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-6 flex flex-col items-center gap-4">
        <div className="w-full flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
          <div className="flex w-full max-w-xl md:max-w-md">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 border border-gray-300 bg-white text-[15px] px-4 py-3 focus:outline-none focus:ring-1 focus:ring-[#ae1932]"
            />
            <button
              type="button"
              className="px-6 py-3 border border-[#ae1932] text-[#ae1932] text-[13px] font-['Archivo'] uppercase tracking-[1px] hover:bg-[#ae1932] hover:text-white transition-colors"
            >
              {t('Join now', 'S\u2019inscrire')}
            </button>
          </div>
          <div className="flex items-center gap-6 text-[#ae1932] text-[13px] font-['Archivo']">
            <div className="flex flex-col items-center">
              <svg
                className="w-10 h-10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M16.5 3a3.5 3.5 0 0 1 3.5 3.5c0 1.456-.887 2.7-2.146 3.236L15 14h2a3 3 0 1 1 0 6h-4v-2h4a1 1 0 1 0 0-2h-4.5l4.08-5.44A1.5 1.5 0 0 0 17.5 8.5 1.5 1.5 0 0 0 16 7h-4V5h4.5Z" />
              </svg>
              <span className="mt-1 text-center leading-tight">
                {t('Buy now', 'Acheter maintenant')}
                <br />
                {t('pay later', 'payer plus tard')}
              </span>
            </div>
            <div className="flex flex-col items-center">
              <svg
                className="w-10 h-10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M3 6h18l-1 9H4L3 6Zm2.5 11a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm13 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
              </svg>
              <span className="mt-1 text-center leading-tight">
                {t('Free shipping', 'Livraison gratuite')}
                <br />
                {t(SHIPPING_FREE_BADGE_EN, SHIPPING_FREE_BADGE_FR)}
              </span>
            </div>
            <div className="flex flex-col items-center">
              <svg
                className="w-10 h-10"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M5 9h14v12H5V9Zm2-5h10v3H7V4Z" />
              </svg>
              <span className="mt-1 text-center leading-tight">
                {t('Free gift', 'Cadeau gratuit')}
                <br />
                {t(GIFT_BADGE_EN, GIFT_BADGE_FR)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 mt-10 pb-10 text-center text-[15px] font-['Archivo'] tracking-[0.2px]">
        <div className="flex flex-wrap justify-center gap-2 md:gap-4">
          <a href="tel:+12362466090" className="text-[#ae1932] hover:underline">
            (+1) 236 246 6090
          </a>
          <span className="text-gray-400">|</span>
          <a
            href="mailto:info@mavala-canada.ca"
            className="text-[#ae1932] hover:underline font-semibold tracking-wide"
          >
            {t('Contact Us', 'Nous joindre')}
          </a>
        </div>
        <div className="mt-3">
          {t('Distributed by', 'Distribué par')}{' '}
          <TrackedOutboundLink
            href="https://www.vanirmerchants.com"
            className="text-[#ae1932] hover:underline"
          >
            Vanir Merchants Incorporated
          </TrackedOutboundLink>
          {t(', authorised distributor of', ', distributeur autorisé de')}{' '}
          <TrackedOutboundLink
            href="http://www.mavala.com"
            className="text-[#ae1932] hover:underline"
          >
            MAVALA
          </TrackedOutboundLink>
        </div>
        <div className="mt-2 text-[14px] text-gray-700">
          © {new Date().getFullYear()} Mavala Canada. {t('All rights reserved.', 'Tous droits réservés.')}
        </div>
        <p className="mt-2 text-[11px] md:text-[12px] text-gray-500 max-w-2xl mx-auto leading-snug">
          {t(
            '* First-order offer (code WELCOME10): 10% off on orders of $49.99 CAD and above, valid on orders placed on or after June 10, 2026. Can be combined with Free shipping offer.',
            '* Offre première commande (code WELCOME10)\u00a0: 10\u00a0% de rabais sur les commandes de 49,99\u00a0$ CAD et plus, valide pour les commandes passées le 10\u00a0juin\u00a02026 ou après. Peut être combinée avec l\u2019offre de livraison gratuite.',
          )}
        </p>
      </div>
    </footer>
  );
}
