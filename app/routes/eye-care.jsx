import {redirect} from 'react-router';

// Redirect /eye-care to /eye-beauty (category consolidation)
export const loader = () => {
  return redirect('/eye-beauty', 301);
};
