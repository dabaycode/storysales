import { useWindowSize } from '@react-hook/window-size';
import { useEffect, useState } from 'react';

export const useCardScale = (defaultWindowHeight = 3205) => {
  const [, height] = useWindowSize();
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setScale(height / defaultWindowHeight);
  }, [height, defaultWindowHeight]);

  return scale;
};
