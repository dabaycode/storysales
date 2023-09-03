import { STORY_HEIGHT, STORY_HEIGHT_LARGE, STORY_WIDTH } from '@features';
import { useWindowSize } from '@react-hook/window-size';
import { useEffect, useRef, useState } from 'react';
import { set } from 'lodash';
import { useElementSize } from './useElementSize';

export const useCardSize = ({
  widthRatio = 0.3365,
  heightRatio = 0.6,
  isLarge = false,
  storyWidth,
  storyHeight,
  containerRef
}: {
  widthRatio?: number;
  heightRatio?: number;
  isLarge?: boolean;
  storyWidth?: number;
  storyHeight?: number;
  containerRef: React.MutableRefObject<HTMLElement | null>;
}) => {
  // const [ratio, setRatio] = useState({
  //   width: widthRatio,
  //   height: heightRatio
  // });

  const containerSize = useElementSize(containerRef);

  const SIZE_HEIGHT_GAP = 70;

  // useEffect(() => {
  //   if (!containerSize?.width || !containerSize?.height || !storyWidth || !storyHeight) return;

  //   setRatio({
  //     width: (storyWidth * storyHeight) / containerSize.height,
  //     height: (storyHeight - SIZE_HEIGHT_GAP) / containerSize.height
  //   });
  // }, [containerSize]);

  // const [, height] = useWindowSize();

  const defaultStoryHeight = isLarge ? STORY_HEIGHT_LARGE : STORY_HEIGHT;

  const [cardSize, setCardSize] = useState({
    width: storyWidth ?? STORY_WIDTH,
    height: storyHeight ?? defaultStoryHeight
  });

  useEffect(() => {
    if (!containerSize?.width || !containerSize?.height || !storyWidth || !storyHeight) return;

    setCardSize({
      width: (storyWidth * containerSize.height) / storyHeight,
      height: containerSize.height
    });

    // setCardSize({
    //   width: ratio.width * containerSize.height,
    //   height: ratio.height * containerSize.height
    // });
  }, [
    // widthRatio,
    // heightRatio,
    isLarge,
    storyWidth,
    storyHeight,
    containerSize?.width,
    containerSize?.height
  ]);

  return cardSize;
};
