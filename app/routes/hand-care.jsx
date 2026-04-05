import {CategoryHero, CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Hand Care | Mavala Switzerland'},
  {name: 'description', content: 'MAVALA Swiss Hand Care Programme.'},
];

export default function HandCarePage() {
  return (
    <>
      <CategoryHero
        imageSrc="/hand-care-hero.jpg"
        alt="Hand care"
        heightClassName="h-[65vh] md:h-[85vh]"
      />
      <CategoryIntro
        title="Hand care"
        description="Creams and treatments for dry or stressed hands."
        buttons={[{label: 'Browse products', to: '/collections/all'}]}
      />
    </>
  );
}

/** @typedef {import('./+types/hand-care').Route} Route */
