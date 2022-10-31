import { useState } from 'react';

export const useForceUpdate = () => {
  const [value, setState] = useState(true);
  return () => setState(!value);
};
