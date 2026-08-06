import {redirect} from 'react-router';

// Redirect /complexion to /face-lips (category consolidation)
export const loader = () => {
  return redirect('/face-lips', 301);
};
