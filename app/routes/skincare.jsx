import {redirect} from 'react-router';

// Redirect /skincare to /face-lips (category consolidation)
export const loader = () => {
  return redirect('/face-lips', 301);
};
