import {CategoryHero, CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Face & Lips | Mavala Switzerland'},
  {
    name: 'description',
    content: 'Facial care and lip products — Swiss Skin Solution and more.',
  },
];

export default function FaceLipsPage() {
  return (
    <>
      <CategoryHero
        imageSrc="/skincare-hero.jpg"
        alt="Face and lips"
        heightClassName="h-[65vh] md:h-[85vh]"
      />
      <CategoryIntro
        title="Face & lips"
        description="Skincare and colour for a refined, natural look."
        buttons={[
          {label: 'Skin diagnosis', to: '/diagnosis'},
          {label: 'Face concerns', to: '/face-concerns'},
        ]}
      />
    </>
  );
}

/** @typedef {import('./+types/face-lips').Route} Route */
