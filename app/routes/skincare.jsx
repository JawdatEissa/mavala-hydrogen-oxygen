import {CategoryHero, CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Skin Care | Mavala Switzerland'},
  {name: 'description', content: 'Swiss Skin Solution and facial care.'},
];

export default function SkincarePage() {
  return (
    <>
      <CategoryHero
        imageSrc="/skincare-hero.jpg"
        alt="Skincare"
        heightClassName="h-[65vh] md:h-[85vh]"
      />
      <CategoryIntro
        title="Skin care"
        description="Alpine botanicals meet dermatological actives."
        buttons={[
          {label: 'Skin diagnosis', to: '/diagnosis'},
          {label: 'Face concerns', to: '/face-concerns'},
        ]}
      />
    </>
  );
}

/** @typedef {import('./+types/skincare').Route} Route */
