import { StoryObjectType, StoryObject } from '../editorSlice';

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
      fillColor: '#5E50B5',
      fillBorderRadius: '5',
      fillOpacity: '1',
      strokeThickness: '3',
      strokeColor: '#FFFFFF',
      strokeOpacity: '1'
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
            color: '#ffffff',
            withFill: false,
            opacity: '1'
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
            fillColor: '#5E50B5',
            fillOpacity: '1',
            strokeThickness: '3',
            strokeColor: '#FFFFFF',
            strokeOpacity: '1'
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
