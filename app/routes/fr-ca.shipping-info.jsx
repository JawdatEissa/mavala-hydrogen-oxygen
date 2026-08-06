/**
 * Livraison & retours en français — /fr-ca/shipping-info
 *
 * Loi 96 (Québec) compliance: version française complète des informations de livraison.
 * Self-canonical; hreflang reciprocity with /shipping-info.
 */
import {Link} from 'react-router';
import {buildMeta} from '~/lib/seo';

export const meta = ({data}) => {
  const origin = data?.seoOrigin || 'https://mavala.ca';
  return buildMeta({
    title: 'Livraison & retours | MAVALA Canada',
    description:
      'Livraison gratuite dès 74,99 $ au Canada. Tarif forfaitaire de 4,99 $ sinon. Délais de livraison, politique de retour et remboursements pour MAVALA Canada.',
    url: `${origin}/fr-ca/shipping-info`,
    enUrl: `${origin}/shipping-info`,
    frUrl: `${origin}/fr-ca/shipping-info`,
    lang: 'fr',
  });
};

export async function loader({request}) {
  const {originFor} = await import('~/lib/seo');
  return {seoOrigin: originFor(request)};
}

export default function LivraisonRetoursPage() {
  return (
    <div>
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h1 className="font-['Archivo'] text-[36px] md:text-[42px] font-semibold text-[#ae1932] uppercase tracking-[2px] leading-tight">
            Livraison &amp; retours
          </h1>
          <p className="font-['Archivo'] text-[16px] md:text-[17px] text-[#5c666f] text-center leading-[1.7] mt-6">
            Nous livrons uniquement aux adresses canadiennes. Pour les autres pays, consultez votre distributeur MAVALA local ou{' '}
            <a
              href="https://www.mavala.com/contact"
              target="_blank"
              rel="noreferrer"
              className="text-[#ae1932] hover:underline"
            >
              MAVALA International
            </a>
            .
          </p>
          <p className="font-['Archivo'] text-[13px] text-gray-400 mt-2">
            Voir aussi{' '}
            <Link to="/shipping-info" className="text-[#ae1932] hover:underline">
              English version
            </Link>
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-[#f6f3ef]">
        <div className="max-w-3xl mx-auto px-6 space-y-8">

          {/* Livraison gratuite */}
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm">
            <h2 className="font-['Archivo'] text-[22px] font-semibold text-[#ae1932] uppercase tracking-[1px] mb-4">
              Livraison gratuite
            </h2>
            <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
              La livraison standard est <strong>gratuite pour toute commande de 74,99 $ CAD ou plus</strong>. Pour les commandes inférieures à 74,99 $, un tarif forfaitaire de <strong>4,99 $ CAD</strong> s&apos;applique partout au Canada.
            </p>
          </div>

          {/* Délais de livraison */}
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm">
            <h2 className="font-['Archivo'] text-[22px] font-semibold text-[#ae1932] uppercase tracking-[1px] mb-4">
              Délais de livraison
            </h2>
            <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] mb-4">
              Les commandes sont traitées dans un délai de <strong>1 à 3 jours ouvrables</strong>. Une fois expédiée, la livraison prend généralement :
            </p>
            <ul className="list-disc list-inside font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] space-y-2 ml-4">
              <li><strong>3 à 7 jours ouvrables</strong> pour la Colombie-Britannique et les provinces voisines</li>
              <li><strong>5 à 10 jours ouvrables</strong> pour le Québec, l'Ontario et l'Alberta</li>
              <li><strong>7 à 14 jours ouvrables</strong> pour les provinces de l'Atlantique et les territoires</li>
            </ul>
            <p className="font-['Archivo'] text-[13px] text-gray-400 mt-4">
              Ces délais sont donnés à titre indicatif et peuvent varier en période de forte activité (fêtes, soldes).
            </p>
          </div>

          {/* Suivi */}
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm">
            <h2 className="font-['Archivo'] text-[22px] font-semibold text-[#ae1932] uppercase tracking-[1px] mb-4">
              Suivi de commande
            </h2>
            <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
              Vous recevrez un courriel de confirmation avec un numéro de suivi dès que votre commande sera expédiée. Vous pourrez suivre votre colis directement sur le site du transporteur.
            </p>
          </div>

          {/* Retours */}
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm">
            <h2 className="font-['Archivo'] text-[22px] font-semibold text-[#ae1932] uppercase tracking-[1px] mb-4">
              Retours &amp; remboursements
            </h2>
            <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] mb-4">
              Vous avez <strong>30 jours</strong> à compter de la réception de votre commande pour retourner un article non utilisé et dans son emballage d'origine.
            </p>
            <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] mb-4">
              Pour initier un retour :
            </p>
            <ol className="list-decimal list-inside font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] space-y-2 ml-4">
              <li>Communiquez avec notre équipe à{' '}
                <a href="mailto:info@mavala-canada.ca" className="text-[#ae1932] hover:underline">
                  info@mavala-canada.ca
                </a>
                {' '}en précisant votre numéro de commande.
              </li>
              <li>Notre équipe vous enverra les instructions de retour en français.</li>
              <li>Retournez l'article par courrier recommandé.</li>
              <li>Le remboursement sera traité dans les 5 à 10 jours ouvrables suivant la réception du retour.</li>
            </ol>
            <p className="font-['Archivo'] text-[13px] text-gray-400 mt-4">
              Les articles ouverts, utilisés ou endommagés ne peuvent pas être retournés sauf en cas de défaut de fabrication.
            </p>
          </div>

          {/* Produits endommagés */}
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm">
            <h2 className="font-['Archivo'] text-[22px] font-semibold text-[#ae1932] uppercase tracking-[1px] mb-4">
              Produits endommagés ou manquants
            </h2>
            <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
              Si vous avez reçu un produit endommagé ou si votre commande est incomplète, communiquez avec nous dans les 48 heures suivant la livraison à{' '}
              <a href="mailto:info@mavala-canada.ca" className="text-[#ae1932] hover:underline">
                info@mavala-canada.ca
              </a>
              . Nous remplacerons le produit ou procéderons à un remboursement complet à notre frais.
            </p>
          </div>

          {/* Service à la clientèle */}
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-sm">
            <h2 className="font-['Archivo'] text-[22px] font-semibold text-[#ae1932] uppercase tracking-[1px] mb-4">
              Service à la clientèle en français
            </h2>
            <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
              Notre équipe est disponible pour répondre à vos questions en français par courriel ou par téléphone :
            </p>
            <div className="mt-4 space-y-2">
              <p className="font-['Archivo'] text-[15px] text-[#5c666f]">
                <span className="font-semibold">Courriel :</span>{' '}
                <a href="mailto:info@mavala-canada.ca" className="text-[#ae1932] hover:underline">
                  info@mavala-canada.ca
                </a>
              </p>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f]">
                <span className="font-semibold">Téléphone :</span>{' '}
                <a href="tel:+12362466090" className="text-[#ae1932] hover:underline">
                  +1 236 246 6090
                </a>
              </p>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
