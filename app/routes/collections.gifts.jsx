import {CategoryHero, CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Gift Sets | Mavala Switzerland'},
  {name: 'description', content: 'Curated MAVALA gift sets and coffrets.'},
];

export default function GiftsCollectionPage() {
  return (
    <>
      <CategoryHero
        imageSrc="/gift-sets-hero.png"
        alt="Gift sets"
        heightClassName="h-[65vh] md:h-[85vh]"
      />
      <CategoryIntro
        title="Gift sets"
        description="Thoughtful sets for every occasion."
        buttons={[{label: 'Open gift collection', to: '/collections/gifts'}]}
      />
    </>
  );
}

/** @typedef {import('./+types/collections.gifts').Route} Route */
