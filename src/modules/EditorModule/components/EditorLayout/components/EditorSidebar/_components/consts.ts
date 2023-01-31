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
    width: 641,
    height: 95,
    x: 220,
    y: 220
  },
  [StoryObjectType.QUESTION]: {
    width: 641,
    height: 90,
    x: 220,
    y: 220
  },
  [StoryObjectType.CLICK_ME]: {
    width: 900,
    height: 192,
    x: 90,
    y: 90
  },
  [StoryObjectType.TALK_ABOUT]: {
    width: 641,
    height: 126,
    x: 220,
    y: 220
  },
  [StoryObjectType.EMOJI_REACTION]: {
    width: 190,
    height: 70
  },
  [StoryObjectType.CHOOSE_ANSWER]: {
    width: 641,
    height: 143,
    x: 220,
    y: 220
  },
  [StoryObjectType.QUIZ_ONE_ANSWER]: {
    width: 900,
    height: 27,
    x: 90,
    y: 90
  },
  [StoryObjectType.QUIZ_MULTIPLE_ANSWERS]: {
    width: 900,
    height: 27,
    x: 90,
    y: 90
  },
  [StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE]: {
    width: 900,
    height: 27,
    x: 90,
    y: 90
  },
  [StoryObjectType.QUIZ_OPEN_ANSWER]: {
    width: 900,
    height: 27,
    x: 90,
    y: 90
  },
  [StoryObjectType.QUIZ_RATE]: {
    width: 900,
    height: 27,
    x: 90,
    y: 90
  }
};

export const DEFAULT_WIDGET_ZINDEX = 3;
