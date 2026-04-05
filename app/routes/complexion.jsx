import {CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Complexion | Mavala Switzerland'},
  {name: 'description', content: 'Even tone and complexion makeup.'},
];

export default function ComplexionPage() {
  return (
    <CategoryIntro
      title="Complexion"
      description="Foundations and correctors for a refined finish."
      buttons={[{label: 'Shop face & lips', to: '/face-lips'}]}
    />
  );
}

/** @typedef {import('./+types/complexion').Route} Route */
