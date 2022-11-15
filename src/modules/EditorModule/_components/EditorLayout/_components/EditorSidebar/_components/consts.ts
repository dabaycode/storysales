import { StoryObjectType } from '@features/stories/types';

export const WIDGET_PARAMS = {
  [StoryObjectType.TEXT]: {
    width: 900,
    height: 27,
    x: 90,
    y: 90
  },
  [StoryObjectType.SWIPE_UP]: {
    width: 100,
    height: 37
  },
  [StoryObjectType.SLIDER]: {
    width: 196,
    height: 100
  },
  [StoryObjectType.QUESTION]: {
    width: 196,
    height: 90
  },
  [StoryObjectType.CLICK_ME]: {
    width: 196,
    height: 50
  },
  [StoryObjectType.TALK_ABOUT]: {
    width: 196,
    height: 126
  },
  [StoryObjectType.EMOJI_REACTION]: {
    width: 190,
    height: 70
  },
  [StoryObjectType.CHOOSE_ANSWER]: {
    width: 196,
    height: 143
  }
};

export const DEFAULT_WIDGET_ZINDEX = 3;
