import { StoryObjectType, WidgetPositionType } from './types';

export const WidgetPositionLimits = {
  [StoryObjectType.CHOOSE_ANSWER]: {
    minWidth: 196,
    maxWidth: 370,
    isAutoHeight: true,
    isResizableX: true,
    isResizableY: false,
    isRotatable: true
  },
  [StoryObjectType.CLICK_ME]: {
    minWidth: 196,
    maxWidth: 370,
    isResizableX: true,
    isResizableY: false,
    isAutoHeight: true,
    isRotatable: true
  },
  [StoryObjectType.ELLIPSE]: {
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  },
  [StoryObjectType.EMOJI_REACTION]: {
    minWidth: 50,
    isAutoWidth: true,
    isResizableX: false,
    isResizableY: false,
    isRotatable: true
  },
  [StoryObjectType.QUESTION]: {
    minWidth: 196,
    maxWidth: 370,
    isAutoHeight: true,
    isResizableX: true,
    isResizableY: false,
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
    isAutoHeight: true,
    isResizableX: true,
    isResizableY: false,
    isRotatable: true
  },
  [StoryObjectType.SWIPE_UP]: {
    isResizableX: false,
    isResizableY: false,
    isRotatable: true
  },
  [StoryObjectType.TALK_ABOUT]: {
    minWidth: 196,
    maxWidth: 370,
    isAutoHeight: true,
    isResizableX: true,
    isResizableY: false,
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
    maxWidth: 370,
    isAutoHeight: true,
    isResizableX: true,
    isResizableY: false,
    isRotatable: true
  },
  [StoryObjectType.GIPHY]: {
    isResizableX: true,
    isResizableY: true,
    isRotatable: true
  }
};
