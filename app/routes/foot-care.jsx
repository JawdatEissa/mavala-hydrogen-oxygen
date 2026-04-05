import {CategoryHero, CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Foot Care | Mavala Switzerland'},
  {name: 'description', content: 'Comfort and beauty for feet — MAVALA foot care.'},
];

export default function FootCarePage() {
  return (
    <>
      <CategoryHero
        imageSrc="/foot-care-hero.jpg"
        alt="Foot care"
        heightClassName="h-[65vh] md:h-[85vh]"
      />
      <CategoryIntro
        title="Foot care"
        description="Freshness, repair, and daily comfort."
        buttons={[{label: 'Browse products', to: '/collections/all'}]}
      />
    </>
  );
}

/** @typedef {import('./+types/foot-care').Route} Route */
