import { useWindowSize } from '@react-hook/window-size';
import { useEffect, useState } from 'react';

export const useCardScale = () => {
  // const DEFAULT_WINDOW_HEIGHT = 950;
  const DEFAULT_WINDOW_HEIGHT = 2630;

  const [, height] = useWindowSize();
  const [scale, setScale] = useState(1);

  useEffect(() => {
    setScale(height / DEFAULT_WINDOW_HEIGHT);
  }, [height]);

  return scale;
};
