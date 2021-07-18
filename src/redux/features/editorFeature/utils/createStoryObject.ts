import { BackgroundType } from '@pages';
import { StoryObject, StoryObjectType } from '../editorSlice';
import { ShareLineIcon } from '../../../../pages/EditorPage/_components/widgets/_components/MaterialIconsPicker/_components/MaterialIcons/icons';

const defaultBackground: BackgroundType = { type: 'color', value: '#5E50B5' };

const defaultRectangleTemplate: StoryObject = {
  id: 0,
  position: {
    left: 100,
    top: 100,
    width: 100,
    height: 100,
    rotate: 0
  },
  content: {
    type: StoryObjectType.RECTANGLE,
    style: {
      fillColor: defaultBackground,
      fillBorderRadius: 5,
      fillOpacity: 100,
      strokeThickness: 3,
      strokeColor: '#FFFFFF',
      strokeOpacity: 100
    }
  }
};

function createStoryObject(type: StoryObjectType): StoryObject {
  switch (type) {
    case StoryObjectType.TEXT:
      return {
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          rotate: 0
        },
        content: {
          type: StoryObjectType.TEXT,
          style: {
            text: 'Test text template',
            fontFamily: 'Arial',
            fontSize: '14px',
            align: 'left',
            color: '#000000',
            withFill: false,
            opacity: 100
          }
        }
      };
    case StoryObjectType.ELLIPSE:
      return {
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          rotate: 0
        },
        content: {
          type: StoryObjectType.ELLIPSE,
          style: {
            fillColor: defaultBackground,
            fillOpacity: 100,
            strokeThickness: 3,
            strokeColor: '#FFFFFF',
            strokeOpacity: 100
          }
        }
      };
    case StoryObjectType.RECTANGLE:
      return defaultRectangleTemplate;
    case StoryObjectType.SWIPE_UP:
      return {
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 100,
          height: 100,
          rotate: 0
        },
        content: {
          type: StoryObjectType.SWIPE_UP,
          style: {
            text: 'Swipe Up',
            fontFamily: 'Arial',
            fontSize: 14,
            color: '#000000',
            url: 'https://example.com',
            icon: {
              name: 'share',
              MaterialIcon: ShareLineIcon
            }
          }
        }
      };
    case StoryObjectType.SLIDER:
      return {
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 196,
          height: 92,
          rotate: 0
        },
        content: {
          type: StoryObjectType.SLIDER,
          style: {
            value: 50,
            emoji: 'smile',
            text: 'How Are You?',
            color: 'white'
          }
        }
      };
    case StoryObjectType.QUESTION:
      return {
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 196,
          height: 92,
          rotate: 0
        },
        content: {
          type: StoryObjectType.QUESTION,
          style: {
            question: 'How Are You?',
            confirm: 'Yes',
            decline: 'No',
            color: '#000000'
          }
        }
      };
    case StoryObjectType.CLICK_ME:
      return {
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 196,
          height: 92,
          rotate: 0
        },
        content: {
          type: StoryObjectType.CLICK_ME,
          style: {
            text: 'Click Me',
            fontFamily: 'Roboto',
            fontSize: '16px',
            color: '#ffffff',
            borderRadius: 50,
            backgroundColor: '#9D09E3',
            borderWidth: 2,
            borderColor: '',
            hasBorder: false,
            url: '',
            icon: {
              name: 'share',
              MaterialIcon: ShareLineIcon
            }
          }
        }
      };
    case StoryObjectType.TALK_ABOUT:
      return {
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 196,
          height: 92,
          rotate: 0
        },
        content: {
          type: StoryObjectType.TALK_ABOUT,
          style: {
            text: 'I talk about...',
            image: null,
            color: 'white'
          }
        }
      };
    case StoryObjectType.EMOJI_REACTION:
      return {
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 196,
          height: 92,
          rotate: 0
        },
        content: {
          type: StoryObjectType.EMOJI_REACTION,
          style: {
            color: 'white',
            emoji: ['smile', 'thumbsup', 'fire']
          }
        }
      };
    case StoryObjectType.TIMER:
      return {
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 196,
          height: 92,
          rotate: 0
        },
        content: {
          type: StoryObjectType.TIMER,
          style: {
            time: new Date(new Date().getTime() + 1000 * 3600 * 12 * 3).getTime(),
            text: 'Timer',
            color: 'white'
          }
        }
      };
    case StoryObjectType.CHOOSE_ANSWER:
      return {
        id: 0,
        position: {
          left: 100,
          top: 100,
          width: 196,
          height: 92,
          rotate: 0
        },
        content: {
          type: StoryObjectType.CHOOSE_ANSWER,
          style: {
            text: 'Choose answer',
            color: 'black',
            markCorrectAnswer: false,
            answers: [
              { id: 'A', title: 'Answer 1' },
              { id: 'B', title: 'Answer 2' }
            ],
            correct: 'A'
          }
        }
      };
    default:
      return defaultRectangleTemplate;
  }
}

export default createStoryObject;
