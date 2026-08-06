import {redirect} from 'react-router';

// Redirect /lips to /face-lips (category consolidation)
export const loader = () => {
  return redirect('/face-lips', 301);
};
