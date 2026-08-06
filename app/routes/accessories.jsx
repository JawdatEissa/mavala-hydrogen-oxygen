import {redirect} from 'react-router';

// Redirect /accessories to /nail-care (category consolidation)
export const loader = () => {
  return redirect('/nail-care', 301);
};
