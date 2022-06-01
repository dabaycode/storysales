import { useWindowSize } from '@react-hook/window-size';
import { useEffect, useState } from 'react';

export const useCardScale = () => {
  const [, height] = useWindowSize();
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setScale(height / 950);
  }, [height]);

  return scale;
};
