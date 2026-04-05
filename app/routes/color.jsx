import {CategoryHero, CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Nail Colour | Mavala Switzerland'},
  {name: 'description', content: 'MAVALA nail polish and colour collections.'},
];

export default function ColorPage() {
  return (
    <>
      <CategoryHero
        imageSrc="/color-hero.jpg"
        alt="Nail colour"
        heightClassName="h-[65vh] md:h-[85vh]"
        objectPosition="50% 30%"
      />
      <CategoryIntro
        title="Nail polish & colour"
        description="Iconic mini colours and long-wear finishes."
        buttons={[{label: 'Shop collections', to: '/collections'}]}
      />
    </>
  );
}

/** @typedef {import('./+types/color').Route} Route */
