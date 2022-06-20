import { StoryObjectType } from './types';
import { getScalableValue } from './utils';

export const WidgetPositionLimits = {
  [StoryObjectType.CHOOSE_ANSWER]: {
    minWidth: getScalableValue(196),
    maxWidth: getScalableValue(370),
    minHeight: getScalableValue(100),
    isAutoHeight: true,
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.CLICK_ME]: {
    minWidth: getScalableValue(196),
    maxWidth: getScalableValue(370),
    minHeight: getScalableValue(50),
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.ELLIPSE]: {
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.EMOJI_REACTION]: {
    minHeight: getScalableValue(70),
    minWidth: getScalableValue(70),
    maxHeight: getScalableValue(130),
    isResizableX: false,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.QUESTION]: {
    minWidth: getScalableValue(196),
    maxWidth: getScalableValue(370),
    minHeight: getScalableValue(90),
    maxHeight: getScalableValue(169),
    ratioIndex: 2.18,
    keepRatio: true,
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.RECTANGLE]: {
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.SLIDER]: {
    minWidth: getScalableValue(196),
    maxWidth: getScalableValue(370),
    minHeight: getScalableValue(100),
    isResizableX: true,
    isResizableY: true,
    isRotatable: true,
    isAutoHeight: true
  },
  [StoryObjectType.SWIPE_UP]: {
    minWidth: getScalableValue(100),
    maxWidth: getScalableValue(370),
    isResizableX: true,
    isResizableY: true,
    isAutoHeight: true,
    isRotatable: true
  },
  [StoryObjectType.TALK_ABOUT]: {
    minWidth: getScalableValue(196),
    maxWidth: getScalableValue(370),
    minHeight: getScalableValue(127),
    maxHeight: getScalableValue(240),
    keepRatio: true,
    ratioIndex: 1.54,
    isAutoHeight: true,
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.TEXT]: {
    isResizableX: true,
    isResizableY: false,
    isAutoHeight: true,
    isRotatable: true
  },
  [StoryObjectType.TIMER]: {
    minWidth: getScalableValue(196),
    minHeight: getScalableValue(100),
    maxHeight: getScalableValue(189),
    maxWidth: getScalableValue(370),
    keepRatio: true,
    ratioIndex: 1.96,
    isAutoHeight: true,
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.GIPHY]: {
    minWidth: getScalableValue(20),
    minHeight: getScalableValue(20),
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  }
};

export const WidgetInitSize = {
  [StoryObjectType.CHOOSE_ANSWER]: {
    width: getScalableValue(196),
    height: 'auto'
  },
  [StoryObjectType.CLICK_ME]: {
    width: getScalableValue(196),
    height: 'auto'
  },
  [StoryObjectType.ELLIPSE]: {
    width: getScalableValue(90),
    height: getScalableValue(27)
  },
  [StoryObjectType.EMOJI_REACTION]: {
    width: 'auto',
    maxWidth: 'getScalableValue(100)%',
    height: getScalableValue(70)
  },
  [StoryObjectType.QUESTION]: {
    width: getScalableValue(196),
    height: getScalableValue(90)
  },
  [StoryObjectType.RECTANGLE]: {
    width: getScalableValue(90),
    height: getScalableValue(27)
  },
  [StoryObjectType.SLIDER]: {
    width: getScalableValue(196),
    height: getScalableValue(100)
  },
  [StoryObjectType.SWIPE_UP]: {
    width: getScalableValue(100),
    height: 'auto'
  },
  [StoryObjectType.TALK_ABOUT]: {
    width: getScalableValue(196),
    height: 'auto'
  },
  [StoryObjectType.TEXT]: {
    width: getScalableValue(90),
    height: 'auto'
  },
  [StoryObjectType.TIMER]: {
    width: getScalableValue(196),
    height: 'auto'
  },
  [StoryObjectType.GIPHY]: {
    width: getScalableValue(100),
    height: getScalableValue(100)
  }
};
