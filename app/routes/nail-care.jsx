import {CategoryHero, CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Nail Care | Mavala Switzerland'},
  {
    name: 'description',
    content: 'Professional nail care and treatment products from MAVALA Switzerland.',
  },
];

export default function NailCarePage() {
  return (
    <>
      <CategoryHero
        imageSrc="/nail-care-hero.jpg"
        alt="Nail care"
        heightClassName="h-[65vh] md:h-[85vh]"
      />
      <CategoryIntro
        title="Nail care"
        description="Strengthen, protect, and beautify your nails with Swiss-formulated care."
        buttons={[
          {label: 'Browse all products', to: '/collections/all'},
          {label: 'Nail diagnosis', to: '/nail-diagnosis'},
        ]}
      />
    </>
  );
}

/** @typedef {import('./+types/nail-care').Route} Route */
