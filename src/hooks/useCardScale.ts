import { useWindowSize } from '@react-hook/window-size';
import { useEffect, useState } from 'react';

// 3205

export const useCardScale = (defaultWindowHeight = 1067) => {
  const [, height] = useWindowSize();
  const [scale, setScale] = useState(0);

  useEffect(() => {
    setScale(height / defaultWindowHeight);
  }, [height, defaultWindowHeight]);

  return scale;
};
