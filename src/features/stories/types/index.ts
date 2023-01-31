/* eslint-disable no-shadow */
import {
  ChooseAnswerParamsType,
  EllipseWidgetParamsType,
  GiphyWidgetParamsType,
  RectangleWidgetParamsType,
  TalkAboutWidgetParamsType,
  TimerWidgetParamsType,
  TextWidgetParamsType,
  SwipeUpWidgetParamsType,
  SliderWidgetParamsType,
  QuestionWidgetParamsType,
  ClickMeWidgetParamsType,
  EmojiReactionWidgetParamsType,
  QuizOneAnswerWidgetParamsType,
  QuizMultipleAnswerWidgetParamsType,
  QuizMultipleAnswerWithImageWidgetParamsType,
  QuizRateWidgetParamsType
} from '@modules';
import { QuizOpenAnswerWidgetParamsType } from '@modules/EditorModule/widgets/QuizOpenAnswerWidget';

export * from './StoriesState';

type ColorValue = { type: 'color'; value: string; isFilled?: boolean };
type GradientValue = { type: 'gradient'; value: string[]; isFilled?: boolean };
type BackgrounValue = {
  type: 'image' | 'video';
  value: string;
  fileId?: string;
  isFilled?: boolean;
};

export type BackgroundBlob = { type: 'image' | 'video'; value: Blob };
export type BackgroundType = GradientValue | ColorValue | BackgrounValue;
export type BorderType = GradientValue | ColorValue;

export enum SaveStatus {
  NOT_SAVED = 'NOT_SAVED',
  SAVING = 'SAVING',
  SAVED = 'SAVED'
}

export enum StorySize {
  SMALL = 'SMALL',
  LARGE = 'LARGE'
}

export enum StoryObjectType {
  RECTANGLE = 'rectangle',
  ELLIPSE = 'ellipse',
  TEXT = 'text',
  SWIPE_UP = 'swipe_up',
  SLIDER = 'slider',
  QUESTION = 'question',
  CLICK_ME = 'click_me',
  TALK_ABOUT = 'talk_about',
  EMOJI_REACTION = 'emoji_reaction',
  TIMER = 'timer',
  CHOOSE_ANSWER = 'choose_answer',
  GIPHY = 'giphy',
  QUIZ_ONE_ANSWER = 'quiz_one_answer',
  QUIZ_MULTIPLE_ANSWERS = 'quiz_multiple_answers',
  QUIZ_OPEN_ANSWER = 'quiz_open_answer',
  QUIZ_MULTIPLE_ANSWER_WITH_IMAGE = 'quiz_one_multiple_with_image',
  QUIZ_RATE = 'quiz_rate'
}
export enum StoryStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  INACTIVE = 'inactive'
}

export enum ElementHorizontalAlign {
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
  CENTER = 'CENTER'
}

export enum ElementVerticalAlign {
  TOP = 'LEFT',
  MIDDLE = 'MIDDLE',
  BOTTOM = 'BOTTOM'
}

export interface RectangleState {
  type: StoryObjectType.RECTANGLE;
  widgetImage?: string;
  params: RectangleWidgetParamsType;
}

export interface EllipseState {
  type: StoryObjectType.ELLIPSE;
  widgetImage?: string;
  params: EllipseWidgetParamsType;
}

export interface TextState {
  type: StoryObjectType.TEXT;
  widgetImage?: string;
  params: TextWidgetParamsType;
}

export interface SwipeUpState {
  type: StoryObjectType.SWIPE_UP;
  widgetImage?: string;
  params: SwipeUpWidgetParamsType;
}

export interface SliderState {
  type: StoryObjectType.SLIDER;
  widgetImage?: string;
  params: SliderWidgetParamsType;
}

export interface QuestionState {
  type: StoryObjectType.QUESTION;
  widgetImage?: string;
  params: QuestionWidgetParamsType;
}

export interface ClickMeState {
  type: StoryObjectType.CLICK_ME;
  widgetImage?: string;
  params: ClickMeWidgetParamsType;
}

export interface TalkAboutState {
  type: StoryObjectType.TALK_ABOUT;
  widgetImage?: string;
  params: TalkAboutWidgetParamsType;
}

export interface EmojiReactionState {
  type: StoryObjectType.EMOJI_REACTION;
  widgetImage?: string;
  params: EmojiReactionWidgetParamsType;
}

export interface TimerState {
  type: StoryObjectType.TIMER;
  widgetImage?: string;
  params: TimerWidgetParamsType;
}

export interface ChooseAnswerState {
  type: StoryObjectType.CHOOSE_ANSWER;
  widgetImage?: string;
  params: ChooseAnswerParamsType;
}

export interface GiphyState {
  type: StoryObjectType.GIPHY;
  widgetImage?: string;
  params: GiphyWidgetParamsType;
}

export interface QuizOneAnswerState {
  type: StoryObjectType.QUIZ_ONE_ANSWER;
  params: QuizOneAnswerWidgetParamsType;
}

export interface QuizMultipleAnswerState {
  type: StoryObjectType.QUIZ_MULTIPLE_ANSWERS;
  params: QuizMultipleAnswerWidgetParamsType;
}

export interface QuizMultipleAnswerWithImageState {
  type: StoryObjectType.QUIZ_MULTIPLE_ANSWER_WITH_IMAGE;
  params: QuizMultipleAnswerWithImageWidgetParamsType;
}

export interface QuizRateState {
  type: StoryObjectType.QUIZ_RATE;
  params: QuizRateWidgetParamsType;
}

export interface QuizOpenAnswerState {
  type: StoryObjectType.QUIZ_OPEN_ANSWER;
  params: QuizOpenAnswerWidgetParamsType;
}

export interface ElementSizeType {
  width: number | string;
  height: number | string;
}

export interface GroupPositionType {
  x: number;
  y: number;
  width: number;
  height: number;
  rotate: number;
  lastAlign?: ElementHorizontalAlign | ElementVerticalAlign | null;
}

export interface WidgetPositionType {
  x: number;
  y: number;
  origin: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  width: number | string;
  height: number;
  rotate: number;
  realWidth: number;
  realHeight: number;
}

export interface WidgetPositionLimitsType {
  minX?: number;
  minY?: number;
  maxX?: number;
  maxY?: number;
  minWidth?: number;
  maxWidth?: number;
  minHeight?: number;
  maxHeight?: number;
  isAutoHeight?: boolean;
  isAutoWidth?: boolean;
  keepRatio?: boolean;
  ratioIndex?: number;
  isResizableX: boolean;
  isResizableY: boolean;
  isRotatable: boolean;
}

export type WidgetContentType =
  | RectangleState
  | EllipseState
  | TextState
  | SwipeUpState
  | SliderState
  | QuestionState
  | ClickMeState
  | TalkAboutState
  | EmojiReactionState
  | TimerState
  | ChooseAnswerState
  | GiphyState
  | QuizOneAnswerState
  | QuizMultipleAnswerState
  | QuizMultipleAnswerWithImageState
  | QuizRateState
  | QuizOpenAnswerState;

export type WidgetParamsType =
  | ChooseAnswerParamsType
  | EllipseWidgetParamsType
  | GiphyWidgetParamsType
  | RectangleWidgetParamsType
  | TalkAboutWidgetParamsType
  | TimerWidgetParamsType
  | TextWidgetParamsType
  | SwipeUpWidgetParamsType
  | SliderWidgetParamsType
  | QuestionWidgetParamsType
  | ClickMeWidgetParamsType
  | EmojiReactionWidgetParamsType
  | QuizOneAnswerWidgetParamsType
  | QuizMultipleAnswerWidgetParamsType
  | QuizRateWidgetParamsType
  | QuizOpenAnswerWidgetParamsType;
export interface Widget {
  id: string;
  position: WidgetPositionType;
  positionLimits: WidgetPositionLimitsType;
  content: WidgetContentType;
}

export interface StoryStatistic {
  actions: number;
  back: number;
  close: number;
  interactions: any;
  duration?: number;
  next: number;
  views: number;
}

export interface Story {
  id: string;
  createdAt: string;
  storyData?: any;
  type: 'new' | 'exist';
  widgets: Widget[];
  background: BackgroundType;
  position: number;
  statistic?: StoryStatistic;
}

export interface FontParamsType {
  style: string;
  weight: number;
}

export type EmojiItemType = {
  name: string;
  unicode: string;
};
