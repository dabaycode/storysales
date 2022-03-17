import {
  ChooseAnswerParamsType,
  EllipseWidgetParamsType,
  GiphyWidgetParamsType,
  RectangleWidgetParamsType,
  TalkAboutWidgetParamsType,
  TimerWidgetParamsType
} from '@modules';
import { TextWidgetParamsType } from '@modules/EditorModule/widgets/TextWidget/_types';
import { SwipeUpWidgetParamsType } from '@modules/EditorModule/widgets/SwipeUpWidget/_types';
import { SliderWidgetParamsType } from '@modules/EditorModule/widgets/SliderWidget/_types';
import { QuestionWidgetParamsType } from '@modules/EditorModule/widgets/QuestionWidget/_types';
import { ClickMeWidgetParamsType } from '@modules/EditorModule/widgets/ClickMeWidget/_types';
import { EmojiReactionWidgetParamsType } from '@modules/EditorModule/widgets/EmojiReactionWidget';

export * from './StoriesState';

type ColorValue = { type: 'color'; value: string };
type GradientValue = { type: 'gradient'; value: string[] };
type BackgrounValue = { type: 'image' | 'video'; value: string; fileId?: string };

export type BackgroundBlob = { type: 'image' | 'video'; value: Blob };
export type BackgroundType = GradientValue | ColorValue | BackgrounValue;
export type BorderType = GradientValue | ColorValue;

// eslint-disable-next-line no-shadow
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
  GIPHY = 'giphy'
}

// eslint-disable-next-line no-shadow
export enum StoryStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  INACTIVE = 'inactive'
}

export interface RectangleState {
  type: StoryObjectType.RECTANGLE;
  params: RectangleWidgetParamsType;
}

export interface EllipseState {
  type: StoryObjectType.ELLIPSE;
  params: EllipseWidgetParamsType;
}

export interface TextState {
  type: StoryObjectType.TEXT;
  params: TextWidgetParamsType;
}

export interface SwipeUpState {
  type: StoryObjectType.SWIPE_UP;
  params: SwipeUpWidgetParamsType;
}

export interface SliderState {
  type: StoryObjectType.SLIDER;
  params: SliderWidgetParamsType;
}

export interface QuestionState {
  type: StoryObjectType.QUESTION;
  params: QuestionWidgetParamsType;
}

export interface ClickMeState {
  type: StoryObjectType.CLICK_ME;
  params: ClickMeWidgetParamsType;
}

export interface TalkAboutState {
  type: StoryObjectType.TALK_ABOUT;
  params: TalkAboutWidgetParamsType;
}

export interface EmojiReactionState {
  type: StoryObjectType.EMOJI_REACTION;
  params: EmojiReactionWidgetParamsType;
}

export interface TimerState {
  type: StoryObjectType.TIMER;
  params: TimerWidgetParamsType;
}

export interface ChooseAnswerState {
  type: StoryObjectType.CHOOSE_ANSWER;
  params: ChooseAnswerParamsType;
}

export interface GiphyState {
  type: StoryObjectType.GIPHY;
  params: GiphyWidgetParamsType;
}

export interface ElementSizeType {
  width: number | string;
  height: number | string;
}

export interface WidgetPositionType {
  x: number;
  y: number;
  width: number | string;
  height: number;
  rotate: number;
  realWidth?: number;
  realHeight?: number;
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

export interface WidgetType {
  id: string;
  position: WidgetPositionType;
  positionLimits: WidgetPositionLimitsType;
  content:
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
    | GiphyState;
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
  widgets: WidgetType[];
  status: StoryStatus;
  background: BackgroundType;
  position: number;
  statistic?: StoryStatistic;
}

export interface StoryState extends Story {
  lastIndex: number;
  selectedWidget: number | null;
  isViewSettings: boolean;
}

export interface FontParamsType {
  style: string;
  weight: number;
}
