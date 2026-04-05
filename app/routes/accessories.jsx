import {CategoryIntro} from '~/components/CategoryLanding';

/** @type {Route.MetaFunction} */
export const meta = () => [
  {title: 'Accessories | Mavala Switzerland'},
  {name: 'description', content: 'Manicure tools and accessories.'},
];

export default function AccessoriesPage() {
  return (
    <CategoryIntro
      title="Accessories"
      description="Professional tools for nails and beauty routines."
      buttons={[
        {label: 'Nail care', to: '/nail-care'},
        {label: 'All products', to: '/collections/all'},
      ]}
    />
  );
}

/** @typedef {import('./+types/accessories').Route} Route */
