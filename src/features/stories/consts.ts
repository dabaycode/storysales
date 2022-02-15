import { StoryObjectType } from './types';

export const WidgetPositionLimits = {
  [StoryObjectType.CHOOSE_ANSWER]: {
    minWidth: 196,
    maxWidth: 370,
    minHeight: 100,
    isAutoHeight: true,
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.CLICK_ME]: {
    minWidth: 196,
    maxWidth: 370,
    minHeight: 50,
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
    minHeight: 70,
    minWidth: 70,
    maxHeight: 130,
    isResizableX: false,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.QUESTION]: {
    minWidth: 196,
    maxWidth: 370,
    minHeight: 90,
    maxHeight: 169,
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
    minWidth: 196,
    maxWidth: 370,
    minHeight: 100,
    maxHeight: 189,
    keepRatio: true,
    ratioIndex: 1.96,
    isResizableX: true,
    isResizableY: true,
    isRotatable: true,
    isAutoHeight: true
  },
  [StoryObjectType.SWIPE_UP]: {
    minWidth: 100,
    maxWidth: 370,
    isResizableX: true,
    isResizableY: true,
    isAutoHeight: true,
    isRotatable: true
  },
  [StoryObjectType.TALK_ABOUT]: {
    minWidth: 196,
    maxWidth: 370,
    minHeight: 127,
    maxHeight: 240,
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
    minWidth: 196,
    minHeight: 100,
    maxHeight: 189,
    maxWidth: 370,
    keepRatio: true,
    ratioIndex: 1.96,
    isAutoHeight: true,
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.GIPHY]: {
    minWidth: 20,
    minHeight: 20,
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  }
};

export const WidgetInitSize = {
  [StoryObjectType.CHOOSE_ANSWER]: {
    width: 196,
    height: 'auto'
  },
  [StoryObjectType.CLICK_ME]: {
    width: 196,
    height: 'auto'
  },
  [StoryObjectType.ELLIPSE]: {
    width: 90,
    height: 27
  },
  [StoryObjectType.EMOJI_REACTION]: {
    width: 'auto',
    maxWidth: '100%',
    height: 70
  },
  [StoryObjectType.QUESTION]: {
    width: 196,
    height: 90
  },
  [StoryObjectType.RECTANGLE]: {
    width: 90,
    height: 27
  },
  [StoryObjectType.SLIDER]: {
    width: 196,
    height: 100
  },
  [StoryObjectType.SWIPE_UP]: {
    width: 100,
    height: 'auto'
  },
  [StoryObjectType.TALK_ABOUT]: {
    width: 196,
    height: 'auto'
  },
  [StoryObjectType.TEXT]: {
    width: 90,
    height: 'auto'
  },
  [StoryObjectType.TIMER]: {
    width: 196,
    height: 'auto'
  },
  [StoryObjectType.GIPHY]: {
    width: 100,
    height: 100
  }
};
