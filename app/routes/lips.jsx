import {CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Lips | Mavala Switzerland'},
  {name: 'description', content: 'Lip care and colour from MAVALA.'},
];

export default function LipsPage() {
  return (
    <CategoryIntro
      title="Lips"
      description="Care and colour for beautiful lips."
      buttons={[{label: 'Shop face & lips', to: '/face-lips'}]}
    />
  );
}

/** @typedef {import('./+types/lips').Route} Route */
