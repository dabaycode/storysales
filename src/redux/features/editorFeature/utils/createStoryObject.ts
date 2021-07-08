import { BackgroundType } from '@pages';
import { StoryObjectType, StoryObject } from '../editorSlice';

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
    default:
      return defaultRectangleTemplate;
  }
}

export default createStoryObject;
