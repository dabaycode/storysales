import { nanoid } from 'nanoid';
import { ShareLineIcon } from '@modules/EditorModule/widgets/_components/MaterialIconsPicker/_components/MaterialIcons/icons';
import { StoryObjectType, WidgetType } from '@modules/EditorModule/types';
import { BackgroundType } from '@modules';

class StoryWidgetFactory {
  protected [StoryObjectType.CHOOSE_ANSWER] = {
    text: 'Choose answer',
    color: 'black',
    markCorrectAnswer: false,
    answers: [
      { id: 'A', title: 'Answer 1' },
      { id: 'B', title: 'Answer 2' }
    ],
    correct: 'A'
  };

  protected [StoryObjectType.CLICK_ME] = {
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
  };

  protected [StoryObjectType.ELLIPSE]: {
    fillColor: BackgroundType;
    fillOpacity: number;
    strokeThickness: number;
    strokeColor: string;
    strokeOpacity: number;
  } = {
    fillColor: { type: 'color', value: '#5E50B5' },
    fillOpacity: 100,
    strokeThickness: 3,
    strokeColor: '#FFFFFF',
    strokeOpacity: 100
  };

  protected [StoryObjectType.EMOJI_REACTION] = {
    color: 'white',
    emoji: ['smile', 'thumbsup', 'fire']
  };

  protected [StoryObjectType.QUESTION] = {
    question: 'How Are You?',
    confirm: 'Yes',
    decline: 'No',
    color: '#000000'
  };

  protected [StoryObjectType.RECTANGLE]: {
    fillColor: BackgroundType;
    fillBorderRadius: number;
    fillOpacity: number;
    strokeThickness: number;
    strokeColor: string;
    strokeOpacity: number;
  } = {
    fillColor: { type: 'color', value: '#5E50B5' },
    fillBorderRadius: 5,
    fillOpacity: 100,
    strokeThickness: 3,
    strokeColor: '#FFFFFF',
    strokeOpacity: 100
  };

  protected [StoryObjectType.SLIDER] = {
    value: 50,
    emoji: 'smile',
    text: 'How Are You?',
    color: 'white'
  };

  protected [StoryObjectType.SWIPE_UP] = {
    text: 'Swipe Up',
    fontFamily: 'Arial',
    fontSize: 14,
    color: '#000000',
    url: 'https://example.com',
    icon: {
      name: 'share',
      MaterialIcon: ShareLineIcon
    }
  };

  protected [StoryObjectType.TALK_ABOUT] = {
    text: 'I talk about...',
    image: null,
    color: 'white'
  };

  protected [StoryObjectType.TEXT] = {
    text: 'Test text template',
    fontFamily: 'Arial',
    fontSize: '14px',
    align: 'left',
    color: '#000000',
    withFill: false,
    opacity: 100
  };

  protected [StoryObjectType.TIMER] = {
    time: new Date(new Date().getTime() + 1000 * 3600 * 12 * 3).getTime(),
    text: 'Timer',
    color: 'white'
  };

  protected [StoryObjectType.GIPHY] = {
    gif: 'null'
  };

  public getDefaultParams(type: StoryObjectType): WidgetType['content'] {
    switch (type) {
      case StoryObjectType.TIMER:
        return { type: StoryObjectType.TIMER, params: this[StoryObjectType.TIMER] };
      case StoryObjectType.TEXT:
        return { type: StoryObjectType.TEXT, params: this[StoryObjectType.TEXT] };
      case StoryObjectType.TALK_ABOUT:
        return { type: StoryObjectType.TALK_ABOUT, params: this[StoryObjectType.TALK_ABOUT] };
      case StoryObjectType.SWIPE_UP:
        return { type: StoryObjectType.SWIPE_UP, params: this[StoryObjectType.SWIPE_UP] };
      case StoryObjectType.SLIDER:
        return { type: StoryObjectType.SLIDER, params: this[StoryObjectType.SLIDER] };
      case StoryObjectType.RECTANGLE:
        return { type: StoryObjectType.RECTANGLE, params: this[StoryObjectType.RECTANGLE] };
      case StoryObjectType.QUESTION:
        return { type: StoryObjectType.QUESTION, params: this[StoryObjectType.QUESTION] };
      case StoryObjectType.GIPHY:
        return { type: StoryObjectType.GIPHY, params: this[StoryObjectType.GIPHY] };
      case StoryObjectType.EMOJI_REACTION:
        return {
          type: StoryObjectType.EMOJI_REACTION,
          params: this[StoryObjectType.EMOJI_REACTION]
        };
      case StoryObjectType.ELLIPSE:
        return { type: StoryObjectType.ELLIPSE, params: this[StoryObjectType.ELLIPSE] };
      case StoryObjectType.CLICK_ME:
        return { type: StoryObjectType.CLICK_ME, params: this[StoryObjectType.CLICK_ME] };
      case StoryObjectType.CHOOSE_ANSWER:
        return { type: StoryObjectType.CHOOSE_ANSWER, params: this[StoryObjectType.CHOOSE_ANSWER] };
      default:
        throw new Error('');
    }
  }

  public make(type: StoryObjectType): WidgetType {
    return {
      id: nanoid(),
      position: {
        x: 100,
        y: 100,
        width: 100,
        height: 100,
        rotate: 0
      },
      content: this.getDefaultParams(type)
    };
  }
}

export default StoryWidgetFactory;
