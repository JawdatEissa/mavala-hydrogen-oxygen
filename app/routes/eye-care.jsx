import {CategoryHero, CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Eye Care | Mavala Switzerland'},
  {name: 'description', content: 'Eye contour care and lash treatments.'},
];

export default function EyeCarePage() {
  return (
    <>
      <CategoryHero
        imageSrc="/eye-beauty-hero.jpg"
        alt="Eye care"
        heightClassName="h-[65vh] md:h-[85vh]"
      />
      <CategoryIntro
        title="Eye care"
        description="Targeted care for the delicate eye area."
        buttons={[{label: 'Browse products', to: '/collections/all'}]}
      />
    </>
  );
}

/** @typedef {import('./+types/eye-care').Route} Route */
