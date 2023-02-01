import { StoryObjectType, WidgetPositionLimitsType } from './types';
import { getScalableValue } from './utils';

export const getWidgetPositionLimits = (type: StoryObjectType): WidgetPositionLimitsType => {
  switch (type) {
    case StoryObjectType.CHOOSE_ANSWER: {
      return {
        minWidth: getScalableValue(196),
        maxWidth: getScalableValue(370),
        minHeight: getScalableValue(100),
        isAutoHeight: true,
        isResizableX: true,
        isResizableY: true,
        isRotatable: true
      };
    }
    case StoryObjectType.CLICK_ME: {
      return {
        minWidth: getScalableValue(196),
        maxWidth: getScalableValue(370),
        minHeight: getScalableValue(50),
        isResizableX: true,
        isResizableY: true,
        isRotatable: true
      };
    }
    case StoryObjectType.ELLIPSE: {
      return {
        isResizableX: true,
        isResizableY: true,
        isRotatable: true
      };
    }
    case StoryObjectType.EMOJI_REACTION: {
      return {
        minHeight: getScalableValue(70),
        minWidth: getScalableValue(70),
        maxHeight: getScalableValue(130),
        isAutoWidth: true,
        isResizableX: false,
        isResizableY: true,
        isRotatable: true
      };
    }
    case StoryObjectType.QUESTION: {
      return {
        minWidth: getScalableValue(196),
        maxWidth: getScalableValue(370),
        minHeight: getScalableValue(90),
        maxHeight: getScalableValue(169),
        ratioIndex: 2.18,
        keepRatio: true,
        isResizableX: true,
        isResizableY: true,
        isRotatable: true,
        isAutoHeight: true
      };
    }
    case StoryObjectType.RECTANGLE: {
      return {
        isResizableX: true,
        isResizableY: true,
        isRotatable: true
      };
    }
    case StoryObjectType.SLIDER: {
      return {
        minWidth: getScalableValue(196),
        maxWidth: getScalableValue(370),
        minHeight: getScalableValue(100),
        isResizableX: true,
        isResizableY: true,
        isRotatable: true,
        isAutoHeight: true
      };
    }
    case StoryObjectType.SWIPE_UP: {
      return {
        minWidth: getScalableValue(100),
        maxWidth: getScalableValue(370),
        isResizableX: true,
        isResizableY: true,
        isAutoHeight: true,
        isRotatable: true
      };
    }
    case StoryObjectType.TALK_ABOUT: {
      return {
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
      };
    }
    case StoryObjectType.TEXT: {
      return {
        isResizableX: true,
        isResizableY: false,
        isAutoHeight: true,
        isRotatable: true
      };
    }
    case StoryObjectType.TIMER: {
      return {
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
      };
    }
    case StoryObjectType.GIPHY: {
      return {
        minWidth: getScalableValue(20),
        minHeight: getScalableValue(20),
        isResizableX: true,
        isResizableY: true,
        isRotatable: true
      };
    }
    case StoryObjectType.QUIZ_ONE_ANSWER: {
      return {
        minWidth: getScalableValue(196),
        maxWidth: getScalableValue(370),
        minHeight: getScalableValue(100),
        isAutoHeight: true,
        isResizableX: true,
        isResizableY: true,
        isRotatable: true
      };
    }
    case StoryObjectType.QUIZ_MULTIPLE_ANSWERS: {
      return {
        minWidth: getScalableValue(196),
        maxWidth: getScalableValue(370),
        minHeight: getScalableValue(100),
        isAutoHeight: true,
        isResizableX: true,
        isResizableY: true,
        isRotatable: true
      };
    }
    case StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE: {
      return {
        minWidth: getScalableValue(196),
        maxWidth: getScalableValue(370),
        minHeight: getScalableValue(100),
        isAutoHeight: true,
        isResizableX: true,
        isResizableY: true,
        isRotatable: true
      };
    }
    case StoryObjectType.QUIZ_RATE: {
      return {
        minWidth: getScalableValue(196),
        maxWidth: getScalableValue(370),
        minHeight: getScalableValue(100),
        isAutoHeight: true,
        isResizableX: true,
        isResizableY: true,
        isRotatable: true
      };
    }
    case StoryObjectType.QUIZ_OPEN_ANSWER: {
      return {
        minWidth: getScalableValue(196),
        maxWidth: getScalableValue(370),
        minHeight: getScalableValue(100),
        isAutoHeight: true,
        isResizableX: true,
        isResizableY: true,
        isRotatable: true
      };
    }
    default: {
      return {
        isResizableX: false,
        isResizableY: false,
        isRotatable: false
      };
    }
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
  },
  [StoryObjectType.QUIZ_ONE_ANSWER]: {
    width: 196,
    height: 'auto'
  },
  [StoryObjectType.QUIZ_MULTIPLE_ANSWERS]: {
    width: 196,
    height: 'auto'
  },
  [StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE]: {
    width: 196,
    height: 'auto'
  },
  [StoryObjectType.QUIZ_RATE]: {
    width: 196,
    height: 'auto'
  },
  [StoryObjectType.QUIZ_OPEN_ANSWER]: {
    width: 196,
    height: 'auto'
  }
};

export const WidgetsToImage = [
  StoryObjectType.CLICK_ME,
  StoryObjectType.SWIPE_UP,
  StoryObjectType.ELLIPSE,
  StoryObjectType.RECTANGLE,
  StoryObjectType.TEXT
];
