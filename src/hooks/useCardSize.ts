import { STORY_HEIGHT, STORY_WIDTH } from '@features';
import { useWindowSize } from '@react-hook/window-size';
import { useEffect, useState } from 'react';

export const useCardSize = (widthRatio = 0.3346, heightRatio = 0.594) => {
  const [, height] = useWindowSize();

  const [cardSize, setCardSize] = useState({
    width: STORY_WIDTH,
    height: STORY_HEIGHT
  });

  useEffect(() => {
    setCardSize({
      width: widthRatio * height,
      height: heightRatio * height
    });
  }, [height]);

  return cardSize;
};
