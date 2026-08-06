/**
 * Politique de confidentialité en français — /fr-ca/privacy-policy
 *
 * Loi 25 (Québec) + Loi 96 compliance:
 *  - Disponible à l'URL /fr-ca/privacy-policy avec lang="fr-CA"
 *  - Se référence elle-même comme canonical (self-canonical)
 *  - Correspond à la version anglaise à /privacy-policy via hreflang reciprocity
 */
import {Link} from 'react-router';
import {buildMeta} from '~/lib/seo';

export const meta = ({data}) => {
  const origin = data?.seoOrigin || 'https://mavala.ca';
  return buildMeta({
    title: 'Politique de confidentialité | MAVALA Canada',
    description:
      'Notre politique de confidentialité explique comment MAVALA Canada (Vanir Merchants Incorporated) collecte et protège vos renseignements personnels.',
    url: `${origin}/fr-ca/privacy-policy`,
    enUrl: `${origin}/privacy-policy`,
    frUrl: `${origin}/fr-ca/privacy-policy`,
    lang: 'fr',
  });
};

export async function loader({request}) {
  const {originFor} = await import('~/lib/seo');
  return {seoOrigin: originFor(request)};
}

export default function PolitiqueConfidentialitePage() {
  return (
    <div>
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="font-['Archivo'] text-[36px] md:text-[42px] font-semibold text-[#ae1932] uppercase tracking-[2px] leading-tight">
            Politique de confidentialité
          </h1>
          <p className="font-['Archivo'] text-[16px] md:text-[17px] text-[#5c666f] mt-6 leading-[1.7]">
            Cette politique explique comment MAVALA Canada recueille et traite vos renseignements personnels.
          </p>
          <p className="font-['Archivo'] text-[13px] text-gray-400 mt-2">
            Dernière mise à jour : juin 2025 · Voir aussi{' '}
            <Link to="/privacy-policy" className="text-[#ae1932] hover:underline">
              English version
            </Link>
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12 bg-[#f6f3ef]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white p-6 md:p-10 rounded-lg shadow-sm space-y-10">

            <div>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Lorsque nous utilisons les termes «&nbsp;nous&nbsp;», «&nbsp;notre&nbsp;» ou «&nbsp;MAVALA Canada&nbsp;», nous faisons référence à Vanir Merchants Incorporated, exploitant du site www.mavala.ca sous licence de MAVALA SA. En accédant à notre site ou en utilisant nos services, vous acceptez les dispositions de la présente politique.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                1. Renseignements que nous collectons
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] mb-4">
                Nous collectons les renseignements personnels que vous nous fournissez, notamment :
              </p>
              <ul className="list-disc list-inside font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] space-y-1 ml-4">
                <li>Nom, adresse courriel, adresse postale, numéro de téléphone</li>
                <li>Renseignements de paiement (traités de façon sécurisée par nos partenaires de paiement)</li>
                <li>Historique de commandes</li>
                <li>Préférences et réponses aux questionnaires beauté</li>
                <li>Données de navigation (via témoins)</li>
              </ul>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                2. Utilisation de vos renseignements
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] mb-4">
                Nous utilisons vos renseignements pour :
              </p>
              <ul className="list-disc list-inside font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] space-y-1 ml-4">
                <li>Traiter et livrer vos commandes</li>
                <li>Vous fournir un service à la clientèle en français ou en anglais</li>
                <li>Vous envoyer des mises à jour sur votre commande</li>
                <li>Vous transmettre des communications marketing si vous y avez consenti</li>
                <li>Améliorer notre site et nos produits</li>
                <li>Respecter nos obligations légales</li>
              </ul>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                3. Témoins (cookies)
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Notre site utilise des témoins pour améliorer votre expérience, mémoriser vos préférences linguistiques, analyser le trafic et personnaliser le contenu. Vous pouvez gérer vos préférences de témoins dans les paramètres de votre navigateur.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                4. Partage de vos renseignements
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Nous ne vendons pas vos renseignements personnels. Nous pouvons les partager avec des prestataires de services tiers (traitement des paiements, expédition, marketing par courriel) dans le but d'exploiter notre boutique. Ces tiers sont tenus de protéger vos renseignements conformément aux lois applicables.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                5. Conservation des données
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Nous conservons vos renseignements personnels aussi longtemps que nécessaire pour atteindre les finalités décrites dans la présente politique, sauf si la loi exige une durée de conservation plus longue.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                6. Vos droits
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] mb-4">
                Conformément à la Loi sur la protection des renseignements personnels dans le secteur privé (Québec — Loi 25) et à la loi fédérale LPRPDE, vous avez le droit de :
              </p>
              <ul className="list-disc list-inside font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] space-y-1 ml-4">
                <li>Accéder à vos renseignements personnels</li>
                <li>Corriger les renseignements inexacts</li>
                <li>Retirer votre consentement à certains traitements</li>
                <li>Demander la suppression de vos renseignements (sous réserve de nos obligations légales)</li>
                <li>Recevoir vos renseignements dans un format structuré (portabilité)</li>
              </ul>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7] mt-4">
                Pour exercer ces droits, communiquez avec notre responsable de la protection des renseignements personnels à{' '}
                <a href="mailto:info@mavala-canada.ca" className="text-[#ae1932] hover:underline">
                  info@mavala-canada.ca
                </a>.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                7. Sécurité
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Nous mettons en œuvre des mesures techniques et organisationnelles raisonnables pour protéger vos renseignements contre l'accès non autorisé, la divulgation, la modification ou la destruction.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                8. Modifications de la politique
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Nous pouvons mettre à jour cette politique périodiquement. Toute modification importante sera signalée sur notre site. En continuant à utiliser notre site après une mise à jour, vous acceptez la nouvelle politique.
              </p>
            </div>

            <div>
              <h2 className="font-['Archivo'] text-[20px] font-semibold text-[#ae1932] mb-4">
                9. Nous joindre
              </h2>
              <p className="font-['Archivo'] text-[15px] text-[#5c666f] leading-[1.7]">
                Vanir Merchants Incorporated — MAVALA Canada
                <br />
                Courriel :{' '}
                <a href="mailto:info@mavala-canada.ca" className="text-[#ae1932] hover:underline">
                  info@mavala-canada.ca
                </a>
                <br />
                Téléphone : <a href="tel:+12362466090" className="text-[#ae1932] hover:underline">+1 236 246 6090</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
