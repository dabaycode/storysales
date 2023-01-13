import { STORY_HEIGHT, STORY_HEIGHT_LARGE, STORY_WIDTH } from '@features';
import { useWindowSize } from '@react-hook/window-size';
import { useEffect, useState } from 'react';

export const useCardSize = (widthRatio = 0.3365, heightRatio = 0.6, isLarge = false) => {
  const [, height] = useWindowSize();

  const [cardSize, setCardSize] = useState({
    width: STORY_WIDTH,
    height: isLarge ? STORY_HEIGHT_LARGE : STORY_HEIGHT
  });

  useEffect(() => {
    setCardSize({
      width: widthRatio * height,
      height: heightRatio * height
    });
  }, [height, widthRatio, heightRatio, isLarge]);

  return cardSize;
};
