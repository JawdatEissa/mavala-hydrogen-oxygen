/**
 * Conditions d'utilisation en français — /fr-ca/terms-and-conditions
 *
 * Loi 96 (Québec) compliance: version française complète des conditions d'utilisation.
 * Self-canonical; hreflang reciprocity with /terms-and-conditions.
 */
import {Link} from 'react-router';
import {buildMeta} from '~/lib/seo';

export const meta = ({data}) => {
  const origin = data?.seoOrigin || 'https://mavala.ca';
  return buildMeta({
    title: "Conditions d'utilisation | MAVALA Canada",
    description:
      "Conditions d'utilisation du site Web et de la boutique en ligne MAVALA Canada.",
    url: `${origin}/fr-ca/terms-and-conditions`,
    enUrl: `${origin}/terms-and-conditions`,
    frUrl: `${origin}/fr-ca/terms-and-conditions`,
    lang: 'fr',
  });
};

export async function loader({request}) {
  const {originFor} = await import('~/lib/seo');
  return {seoOrigin: originFor(request)};
}

export default function ConditionsUtilisationPage() {
  return (
    <div>
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-['Archivo'] text-[36px] md:text-[42px] font-semibold text-[#ae1932] uppercase tracking-[2px] leading-tight">
            Conditions d'utilisation
          </h1>
          <p className="font-['Archivo'] text-[13px] text-gray-400 mt-4">
            Dernière mise à jour : juin 2025 · Voir aussi{' '}
            <Link to="/terms-and-conditions" className="text-[#ae1932] hover:underline">
              English version
            </Link>
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-[#f6f3ef]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white p-6 md:p-10 rounded-lg shadow-sm space-y-10">

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                1. Acceptation des conditions
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                En accédant ou en utilisant le site www.mavala.ca («&nbsp;le Site&nbsp;»), vous acceptez d'être lié par les présentes conditions d'utilisation. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser le Site. Le Site est exploité par Vanir Merchants Incorporated («&nbsp;MAVALA Canada&nbsp;»), distributeur autorisé de MAVALA SA (Suisse).
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                2. Produits et disponibilité
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Nous faisons tout notre possible pour assurer l'exactitude des descriptions, prix et disponibilités des produits sur le Site. Cependant, les erreurs sont possibles. En cas d'erreur dans le prix d'un produit commandé, nous vous en informerons et vous pourrez confirmer la commande au prix corrigé ou l'annuler.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                3. Commandes et paiement
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Toutes les commandes sont soumises à acceptation et disponibilité. Nous nous réservons le droit de refuser ou d'annuler toute commande pour quelque raison que ce soit. Les prix sont affichés en dollars canadiens (CAD) et comprennent les taxes applicables au moment du paiement.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                4. Livraison
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Nous livrons aux adresses canadiennes uniquement. La livraison est gratuite pour les commandes de 74,99 $ CAD et plus; un tarif forfaitaire de 4,99 $ CAD s&apos;applique en dessous de ce seuil. Les délais de livraison sont donnés à titre indicatif et peuvent varier. Consultez notre{' '}
                <Link to="/fr-ca/shipping-info" className="text-[#ae1932] hover:underline">
                  page Livraison &amp; retours
                </Link>
                {' '}pour les détails complets.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                5. Retours et remboursements
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Vous pouvez retourner la plupart des articles non utilisés dans les 30 jours suivant la réception. Pour initier un retour, contactez notre équipe du service à la clientèle à{' '}
                <a href="mailto:info@mavala-canada.ca" className="text-[#ae1932] hover:underline">
                  info@mavala-canada.ca
                </a>
                . Les frais de retour sont à la charge du client sauf en cas de produit défectueux ou d'erreur de notre part.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                6. Propriété intellectuelle
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Tout le contenu du Site (textes, images, logos, marques) est protégé par les lois sur la propriété intellectuelle et appartient à MAVALA Canada ou à ses concédants de licence. Vous n'êtes pas autorisé à copier, reproduire ou distribuer ce contenu sans notre autorisation écrite préalable.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                7. Limitation de responsabilité
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Dans la mesure permise par la loi, MAVALA Canada ne sera pas responsable des dommages indirects, accessoires, spéciaux ou consécutifs découlant de l'utilisation du Site ou de l'achat de produits. Notre responsabilité totale est limitée au prix payé pour le produit concerné.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                8. Droit applicable
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Les présentes conditions sont régies par les lois de la province de Colombie-Britannique et les lois fédérales du Canada applicables. Tout litige sera soumis à la compétence exclusive des tribunaux de la Colombie-Britannique, sans préjudice des droits qui vous sont accordés par les lois de votre province de résidence.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                9. Langue
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Conformément à la Charte de la langue française (Loi 96), ces conditions sont mises à votre disposition en français. En cas de divergence entre la version française et la version anglaise, la version française prévaut pour les consommateurs québécois.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                10. Nous joindre
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Pour toute question relative à ces conditions, communiquez avec nous :
                <br />
                <a href="mailto:info@mavala-canada.ca" className="text-[#ae1932] hover:underline">
                  info@mavala-canada.ca
                </a>
                {' '}· <a href="tel:+12362466090" className="text-[#ae1932] hover:underline">+1 236 246 6090</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
