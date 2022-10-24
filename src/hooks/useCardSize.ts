import { STORY_HEIGHT, STORY_WIDTH } from '@features';
import { useWindowSize } from '@react-hook/window-size';
import { useEffect, useState } from 'react';

export const useCardSize = () => {
  const [, height] = useWindowSize();

  const RATIO_INDEX = {
    WIDTH: 0.41,
    HEIGHT: 0.73
  };

  const [cardSize, setCardSize] = useState({
    width: STORY_WIDTH,
    height: STORY_HEIGHT
  });

  useEffect(() => {
    setCardSize({
      width: Math.round(RATIO_INDEX.WIDTH * height),
      height: Math.round(RATIO_INDEX.HEIGHT * height)
    });
  }, [height]);

  return cardSize;
};
