import {useT} from '~/lib/useLocale';

export function MavalaCares() {
  const t = useT();
  return (
    <section className="bg-[#f6f3ef] py-10 md:py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="about-section-title font-['Archivo'] text-[32px] md:text-[38px] font-medium text-[#ae1932] uppercase text-center tracking-[1px] mb-3">
          {t('MAVALA CARES', 'MAVALA S\'ENGAGE')}
        </h2>

        <p className="about-copy text-center text-gray-600 text-[14px] md:text-[15px] mb-6 md:mb-8 max-w-3xl mx-auto">
          {t(
            'We care about the planet. We aim to minimise our impact on the environment through the following measures:',
            'Nous nous soucions de la planète. Nous visons à minimiser notre impact sur l\'environnement grâce aux mesures suivantes :',
          )}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-14 md:mb-18 max-w-[95%] mx-auto">
          <div className="bg-white rounded-lg px-5 md:px-6 py-6 md:py-7 shadow-sm">
            <h3 className="font-['Archivo'] text-[17px] md:text-[18px] font-semibold text-gray-800 mb-2">
              {t('Ingredients', 'Ingrédients')}
            </h3>
            <p className="about-copy text-gray-600 text-[13px] md:text-[14px] leading-relaxed">
              {t(
                'We source our ingredients and raw materials from the nearest suppliers in Switzerland to reduce our carbon footprint. We also increasingly use ingredients that are readily biodegradable. In particular, we do not use plastic microbeads nor cyclopentasiloxane (D5), which contribute to ocean pollution.',
                'Nous nous approvisionnons en ingrédients et matières premières auprès des fournisseurs les plus proches en Suisse pour réduire notre empreinte carbone. Nous utilisons aussi de plus en plus d\'ingrédients facilement biodégradables. En particulier, nous n\'utilisons pas de microbilles de plastique ni de cyclopentasiloxane (D5), qui contribuent à la pollution des océans.',
              )}
            </p>
          </div>

          <div className="bg-white rounded-lg px-5 md:px-6 py-6 md:py-7 shadow-sm">
            <h3 className="font-['Archivo'] text-[17px] md:text-[18px] font-semibold text-gray-800 mb-2">
              {t('Packaging', 'Emballage')}
            </h3>
            <p className="about-copy text-gray-600 text-[13px] md:text-[14px] leading-relaxed">
              {t(
                'Whenever possible, we package our products without a box or cellophane and in recycled and recyclable materials (including plastic and glass) to reduce waste. We have also implemented clear labelling on product packaging to assist you in knowing which part of the packaging can be recycled and how.',
                'Dans la mesure du possible, nous emballons nos produits sans boîte ni cellophane et dans des matériaux recyclés et recyclables (y compris le plastique et le verre) pour réduire les déchets. Nous avons également mis en place un étiquetage clair sur les emballages pour vous aider à savoir quelle partie est recyclable et comment.',
              )}
            </p>
          </div>

          <div className="bg-white rounded-lg px-5 md:px-6 py-6 md:py-7 shadow-sm">
            <h3 className="font-['Archivo'] text-[17px] md:text-[18px] font-semibold text-gray-800 mb-2">
              {t('Manufacturing', 'Fabrication')}
            </h3>
            <p className="about-copy text-gray-600 text-[13px] md:text-[14px] leading-relaxed">
              {t(
                'Whenever possible, we manufacture under cold conditions to reduce energy consumption. We are also implementing strict waste separation and recycling processes in our production site and warehouses, including that of our Canadian distributor.',
                'Dans la mesure du possible, nous fabriquons à froid pour réduire la consommation d\'énergie. Nous mettons également en œuvre des processus stricts de tri et de recyclage des déchets dans notre site de production et nos entrepôts, y compris celui de notre distributeur canadien.',
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-14 lg:gap-20">
          <img
            src="/mavala-cares-images/Not tested on Animals.png"
            alt={t('Not tested on animals', 'Non testé sur les animaux')}
            className="h-[120px] md:h-[150px] lg:h-[180px] w-auto object-contain mix-blend-multiply"
          />
          <img
            src="/mavala-cares-images/Vegan.png"
            alt={t('Vegan', 'Végane')}
            className="h-[120px] md:h-[150px] lg:h-[180px] w-auto object-contain mix-blend-multiply"
          />
          <img
            src="/mavala-cares-images/Natural Ingredients - White Background NON TRANSPARENT.png"
            alt={t('Natural Ingredients', 'Ingrédients naturels')}
            className="h-[120px] md:h-[150px] lg:h-[180px] w-auto object-contain mix-blend-multiply"
          />
          <img
            src="/mavala-cares-images/Mavala Cares FSC.png"
            alt={t('FSC Certified', 'Certifié FSC')}
            className="h-[120px] md:h-[150px] lg:h-[180px] w-auto object-contain mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  );
}
