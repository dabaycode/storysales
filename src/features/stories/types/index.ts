/* eslint-disable no-shadow */
import {
  BackgroundType,
  ChooseAnswerState,
  ClickMeState,
  EllipseState,
  EmojiReactionState,
  GiphyState,
  QuestionState,
  QuizMultipleAnswerState,
  QuizMultipleAnswerWithImageState,
  QuizOneAnswerState,
  QuizOpenAnswerState,
  QuizRateState,
  RectangleState,
  SliderState,
  SwipeUpState,
  TalkAboutState,
  TextState,
  TimerState,
  WidgetObjectType
} from '@storysdk/react';

export * from './StoriesState';

export enum SaveStatus {
  NOT_SAVED = 'NOT_SAVED',
  SAVING = 'SAVING',
  SAVED = 'SAVED'
}

export enum StorySize {
  SMALL = 'SMALL',
  LARGE = 'LARGE'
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
export interface ElementSizeType {
  width: number | string;
  height: number | string;
}

export type BackgroundBlob = { type: 'image' | 'video'; value: Blob };
export interface GroupPositionType {
  x: number;
  y: number;
  width: number;
  height: number;
  rotate: number;
  lastAlign?: ElementHorizontalAlign | ElementVerticalAlign | null;
}

// export interface WidgetPositionType {
//   x: number;
//   y: number;
//   origin: {
//     x: number;
//     y: number;
//     width: number;
//     height: number;
//   };
//   width: number | string;
//   height: number;
//   rotate: number;
//   realWidth: number;
//   realHeight: number;
// }

// export interface WidgetPositionLimitsType {
//   minX?: number;
//   minY?: number;
//   maxX?: number;
//   maxY?: number;
//   minWidth?: number;
//   maxWidth?: number;
//   minHeight?: number;
//   maxHeight?: number;
//   isAutoHeight?: boolean;
//   isAutoWidth?: boolean;
//   keepRatio?: boolean;
//   ratioIndex?: number;
//   isResizableX: boolean;
//   isResizableY: boolean;
//   isRotatable: boolean;
// }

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
  widgets: WidgetObjectType[];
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
