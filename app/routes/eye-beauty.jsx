import {CategoryHero, CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Eye Beauty | Mavala Switzerland'},
  {name: 'description', content: 'Lashes, brows, and eye care from MAVALA.'},
];

export default function EyeBeautyPage() {
  return (
    <>
      <CategoryHero
        imageSrc="/eye-beauty-hero.jpg"
        alt="Eye beauty"
        heightClassName="h-[65vh] md:h-[85vh]"
      />
      <CategoryIntro
        title="Eye beauty"
        description="Serums, mascaras, and care for lashes and brows."
        buttons={[{label: 'Browse products', to: '/collections/all'}]}
      />
    </>
  );
}

/** @typedef {import('./+types/eye-beauty').Route} Route */
