import { nanoid } from 'nanoid';
import {
  EllipseWidgetParamsType,
  RectangleWidgetParamsType,
  ChooseAnswerParamsType,
  ClickMeWidgetParamsType,
  TextWidgetParamsType,
  EmojiReactionWidgetParamsType,
  QuestionWidgetParamsType,
  SliderWidgetParamsType,
  SwipeUpWidgetParamsType,
  TalkAboutWidgetParamsType,
  TimerWidgetParamsType,
  GiphyWidgetParamsType,
  QuizOneAnswerWidgetParamsType,
  QuizMultipleAnswerWidgetParamsType,
  QuizMultipleAnswerWithImageWidgetParamsType,
  QuizRateWidgetParamsType
} from '@modules';
import { getWidgetPositionLimits } from '@features/stories/consts';
import { DEFAULT_WIDGET_PARAMS } from '@features/consts';
import { WIDGET_PARAMS } from '@modules/EditorModule/components/EditorLayout/components/EditorSidebar/_components/consts';
import { QuizOpenAnswerWidgetParamsType } from '@modules/EditorModule/widgets/QuizOpenAnswerWidget';
import i18n from '../../../i18n/i18n';
import { StoryObjectType, Widget } from '../types';
import { getScalableValue } from './calculateWidgetsValues';

class StoryWidgetFactory {
  protected [StoryObjectType.CHOOSE_ANSWER] = (): ChooseAnswerParamsType => ({
    text: i18n.t('editor.widgets.howAreYou'),
    color: 'black',
    markCorrectAnswer: false,
    answers: [
      { id: 'A', title: i18n.t('editor.widgets.answers.answer1') },
      { id: 'B', title: i18n.t('editor.widgets.answers.answer2') }
    ],
    correct: 'A',
    isTitleHidden: false
  });

  protected [StoryObjectType.CLICK_ME] = (
    font?: string,
    nextStoryId?: string
  ): ClickMeWidgetParamsType => ({
    text: i18n.t('editor.widgets.clickMe'),
    fontFamily: font ?? 'Roboto',
    fontSize: 64,
    iconSize: 64,
    color: { type: 'color', value: '#ffffff' },
    fontParams: { style: 'normal', weight: 400 },
    opacity: 100,
    borderOpacity: 100,
    hasIcon: false,
    borderRadius: getScalableValue(50),
    backgroundColor: { type: 'color', value: '#FD19CC' },
    borderWidth: getScalableValue(2),
    borderColor: { type: 'color', value: '#ffffff' },
    hasBorder: false,
    url: '',
    storyId: nextStoryId ?? '',
    actionType: 'link',
    icon: {
      name: 'ShareLineIcon'
    }
  });

  protected [StoryObjectType.ELLIPSE] = (): EllipseWidgetParamsType => ({
    fillColor: { type: 'color', value: '#5E50B5' },
    fillOpacity: 100,
    widgetOpacity: 100,
    strokeThickness: 3,
    strokeColor: { type: 'color', value: '#FFFFFF' },
    strokeOpacity: 100,
    hasBorder: false
  });

  protected [StoryObjectType.EMOJI_REACTION] = (): EmojiReactionWidgetParamsType => ({
    color: 'white',
    emoji: [
      { name: 'smile', unicode: '1f604' },
      { name: 'thumbsup', unicode: '1f44d' },
      { name: 'fire', unicode: '1f525' }
    ]
  });

  protected [StoryObjectType.QUESTION] = (): QuestionWidgetParamsType => ({
    question: i18n.t('editor.widgets.howAreYou'),
    confirm: i18n.t('form.yes'),
    decline: i18n.t('form.no'),
    color: '#000000',
    isTitleHidden: false
  });

  protected [StoryObjectType.RECTANGLE] = (): RectangleWidgetParamsType => ({
    fillColor: { type: 'color', value: '#5E50B5' },
    fillBorderRadius: 5,
    widgetOpacity: 100,
    fillOpacity: 100,
    strokeThickness: 3,
    strokeColor: { type: 'color', value: '#FFFFFF' },
    strokeOpacity: 100,
    hasBorder: false
  });

  protected [StoryObjectType.SLIDER] = (): SliderWidgetParamsType => ({
    value: 50,
    emoji: { name: 'smile', unicode: '1f604' },
    text: i18n.t('editor.widgets.howAreYou'),
    color: 'white'
  });

  protected [StoryObjectType.SWIPE_UP] = (font?: string): SwipeUpWidgetParamsType => ({
    text: i18n.t('editor.widgets.swipeUp'),
    fontFamily: font ?? 'Roboto',
    fontSize: 64,
    iconSize: 67,
    color: { type: 'color', value: '#000000' },
    opacity: 100,
    fontParams: { style: 'normal', weight: 400 },
    url: '',
    icon: {
      name: 'IconChevronCircleUp'
    }
  });

  protected [StoryObjectType.TALK_ABOUT] = (font?: string): TalkAboutWidgetParamsType => ({
    text: i18n.t('editor.widgets.talkAbout'),
    image: null,
    color: 'white',
    isTitleHidden: false,
    fontFamily: font ?? 'Roboto',
    fontParams: { style: 'normal', weight: 400 },
    fontColor: { type: 'color', value: '#000000' }
  });

  protected [StoryObjectType.TEXT] = (font?: string): TextWidgetParamsType => ({
    text: i18n.t('editor.widgets.yourText'),
    fontFamily: font ?? 'Roboto',
    fontSize: 64,
    fontParams: { style: 'normal', weight: 400 },
    align: 'left',
    color: { type: 'color', value: '#000000' },
    withFill: false,
    opacity: 100,
    widgetOpacity: 100,
    backgroundColor: { type: 'color', value: '#ffffff' },
    backgroundOpacity: 100
  });

  protected [StoryObjectType.TIMER] = (): TimerWidgetParamsType => ({
    time: new Date(new Date().getTime() + 1000 * 3600 * 12 * 3).getTime(),
    text: i18n.t('editor.widgets.timer'),
    color: 'white'
  });

  protected [StoryObjectType.GIPHY] = (): GiphyWidgetParamsType => ({
    gif: 'null',
    widgetOpacity: 100,
    borderRadius: 0
  });

  protected [StoryObjectType.QUIZ_ONE_ANSWER] = (): QuizOneAnswerWidgetParamsType => ({
    title: i18n.t('editor.widgets.quizOneAnswer'),
    answers: [
      {
        id: 'A',
        emoji: { name: 'smile', unicode: '1f604' },
        title: i18n.t('editor.widgets.answers.answer1')
      },
      {
        id: 'B',
        emoji: { name: 'smile', unicode: '1f604' },
        title: i18n.t('editor.widgets.answers.answer2')
      }
    ],
    isTitleHidden: false
  });

  protected [StoryObjectType.QUIZ_MULTIPLE_ANSWERS] = (): QuizMultipleAnswerWidgetParamsType => ({
    title: i18n.t('editor.widgets.quizMultipleAnswer'),
    answers: [
      {
        id: nanoid(),
        emoji: { name: 'smile', unicode: '1f604' },
        title: i18n.t('editor.widgets.answers.answer1')
      },
      {
        id: nanoid(),
        emoji: { name: 'smile', unicode: '1f604' },
        title: i18n.t('editor.widgets.answers.answer2')
      }
    ],
    isTitleHidden: false
  });

  protected [StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE] = (): QuizMultipleAnswerWithImageWidgetParamsType => ({
    title: i18n.t('editor.widgets.quizMultipleAnswerWithImage'),
    answers: [
      {
        id: nanoid(),
        title: i18n.t('editor.widgets.answers.answer1')
      },
      {
        id: nanoid(),
        title: i18n.t('editor.widgets.answers.answer2')
      }
    ],
    isTitleHidden: false
  });

  protected [StoryObjectType.QUIZ_RATE] = (): QuizRateWidgetParamsType => ({
    title: i18n.t('editor.widgets.quizRate'),
    storeLinks: {
      ios: '',
      android: '',
      web: '',
      reactNative: ''
    },
    isTitleHidden: false
  });

  protected [StoryObjectType.QUIZ_OPEN_ANSWER] = (): QuizOpenAnswerWidgetParamsType => ({
    title: i18n.t('editor.widgets.quizOpenAnswer'),
    isTitleHidden: false
  });

  public getDefaultParams(
    type: StoryObjectType,
    font?: string,
    nextStoryId?: string
  ): Widget['content'] {
    switch (type) {
      case StoryObjectType.TIMER:
        return { type: StoryObjectType.TIMER, params: this[StoryObjectType.TIMER]() };
      case StoryObjectType.TEXT:
        return { type: StoryObjectType.TEXT, params: this[StoryObjectType.TEXT](font) };
      case StoryObjectType.TALK_ABOUT:
        return {
          type: StoryObjectType.TALK_ABOUT,
          params: this[StoryObjectType.TALK_ABOUT]()
        };
      case StoryObjectType.SWIPE_UP:
        return { type: StoryObjectType.SWIPE_UP, params: this[StoryObjectType.SWIPE_UP](font) };
      case StoryObjectType.SLIDER:
        return { type: StoryObjectType.SLIDER, params: this[StoryObjectType.SLIDER]() };
      case StoryObjectType.RECTANGLE:
        return { type: StoryObjectType.RECTANGLE, params: this[StoryObjectType.RECTANGLE]() };
      case StoryObjectType.QUESTION:
        return { type: StoryObjectType.QUESTION, params: this[StoryObjectType.QUESTION]() };
      case StoryObjectType.GIPHY:
        return { type: StoryObjectType.GIPHY, params: this[StoryObjectType.GIPHY]() };
      case StoryObjectType.EMOJI_REACTION:
        return {
          type: StoryObjectType.EMOJI_REACTION,
          params: this[StoryObjectType.EMOJI_REACTION]()
        };
      case StoryObjectType.ELLIPSE:
        return { type: StoryObjectType.ELLIPSE, params: this[StoryObjectType.ELLIPSE]() };
      case StoryObjectType.CLICK_ME:
        return {
          type: StoryObjectType.CLICK_ME,
          params: this[StoryObjectType.CLICK_ME](font, nextStoryId)
        };
      case StoryObjectType.CHOOSE_ANSWER:
        return {
          type: StoryObjectType.CHOOSE_ANSWER,
          params: this[StoryObjectType.CHOOSE_ANSWER]()
        };
      case StoryObjectType.QUIZ_ONE_ANSWER:
        return {
          type: StoryObjectType.QUIZ_ONE_ANSWER,
          params: this[StoryObjectType.QUIZ_ONE_ANSWER]()
        };
      case StoryObjectType.QUIZ_MULTIPLE_ANSWERS:
        return {
          type: StoryObjectType.QUIZ_MULTIPLE_ANSWERS,
          params: this[StoryObjectType.QUIZ_MULTIPLE_ANSWERS]()
        };
      case StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE:
        return {
          type: StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE,
          params: this[StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE]()
        };
      case StoryObjectType.QUIZ_OPEN_ANSWER:
        return {
          type: StoryObjectType.QUIZ_OPEN_ANSWER,
          params: this[StoryObjectType.QUIZ_OPEN_ANSWER]()
        };
      case StoryObjectType.QUIZ_RATE:
        return {
          type: StoryObjectType.QUIZ_RATE,
          params: this[StoryObjectType.QUIZ_RATE]()
        };
      default:
        throw new Error('Unknown widget');
    }
  }

  static getDefaultSize(type: StoryObjectType): { width: number; height: number } {
    switch (type) {
      case StoryObjectType.TIMER:
        return {
          width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
          height: getScalableValue(DEFAULT_WIDGET_PARAMS.height)
        };
      case StoryObjectType.TEXT:
        return {
          width: WIDGET_PARAMS[StoryObjectType.TEXT].width,
          height: getScalableValue(WIDGET_PARAMS[StoryObjectType.TEXT].height)
        };
      case StoryObjectType.TALK_ABOUT:
        return {
          width: WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].width,
          height: WIDGET_PARAMS[StoryObjectType.TALK_ABOUT].height
        };
      case StoryObjectType.SWIPE_UP:
        return {
          width: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].width),
          height: getScalableValue(WIDGET_PARAMS[StoryObjectType.SWIPE_UP].height)
        };
      case StoryObjectType.SLIDER:
        return {
          width: WIDGET_PARAMS[StoryObjectType.SLIDER].width,
          height: WIDGET_PARAMS[StoryObjectType.SLIDER].height
        };
      case StoryObjectType.RECTANGLE:
        return {
          width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
          height: getScalableValue(DEFAULT_WIDGET_PARAMS.height)
        };
      case StoryObjectType.QUESTION:
        return {
          width: WIDGET_PARAMS[StoryObjectType.QUESTION].width,
          height: WIDGET_PARAMS[StoryObjectType.QUESTION].height
        };
      case StoryObjectType.GIPHY:
        return {
          width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
          height: getScalableValue(DEFAULT_WIDGET_PARAMS.height)
        };
      case StoryObjectType.EMOJI_REACTION:
        return {
          width: getScalableValue(WIDGET_PARAMS[StoryObjectType.EMOJI_REACTION].width),
          height: getScalableValue(WIDGET_PARAMS[StoryObjectType.EMOJI_REACTION].height)
        };
      case StoryObjectType.ELLIPSE:
        return {
          width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
          height: getScalableValue(DEFAULT_WIDGET_PARAMS.height)
        };
      case StoryObjectType.CLICK_ME:
        return {
          width: WIDGET_PARAMS[StoryObjectType.CLICK_ME].width,
          height: WIDGET_PARAMS[StoryObjectType.CLICK_ME].height
        };
      case StoryObjectType.CHOOSE_ANSWER:
        return {
          width: WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].width,
          height: WIDGET_PARAMS[StoryObjectType.CHOOSE_ANSWER].height
        };
      default:
        return {
          width: getScalableValue(DEFAULT_WIDGET_PARAMS.width),
          height: getScalableValue(DEFAULT_WIDGET_PARAMS.height)
        };
    }
  }

  public make(type: StoryObjectType, content?: any): Widget {
    const widgetSize = StoryWidgetFactory.getDefaultSize(type);

    return this.makeWithPosition(
      type,
      {
        x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
        y: getScalableValue(DEFAULT_WIDGET_PARAMS.y),
        width: widgetSize.width,
        height: widgetSize.height,
        realWidth: widgetSize.width,
        realHeight: widgetSize.height,
        origin: {
          width: widgetSize.width,
          height: widgetSize.height,
          x: getScalableValue(DEFAULT_WIDGET_PARAMS.x),
          y: getScalableValue(DEFAULT_WIDGET_PARAMS.y)
        },
        rotate: 0
      },
      undefined,
      content
    );
  }

  public makeWithPosition(
    type: StoryObjectType,
    position: Widget['position'],
    font?: string,
    content?: any,
    nextStoryId?: string
  ): Widget {
    return {
      id: `W${nanoid()}`,
      position,
      positionLimits: getWidgetPositionLimits(type),
      content: content ?? this.getDefaultParams(type, font, nextStoryId)
    };
  }
}

export default StoryWidgetFactory;
