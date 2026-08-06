import {redirect} from 'react-router';

/**
 * `/collections/all` is retired. Permanent redirect to the homepage anchor for
 * "Shop by category" (see `id="shop-by-category"` in `_index.jsx`).
 *
 * @returns {never}
 */
export function loader() {
  throw redirect('/#shop-by-category', {status: 301});
}

/** Never rendered — loader always redirects. */
export default function CollectionsAllRetired() {
  return null;
}

/** @typedef {import('./+types/collections.all').Route} Route */
