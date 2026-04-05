import {redirect} from 'react-router';

/**
 * Legacy Remix path `/blog` → Hydrogen blog index.
 */
export function loader() {
  return redirect('/blogs');
}

/** @typedef {import('./+types/blog._index').Route} Route */
