import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  BackgroundType,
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

export interface EllipseState {
  type: StoryObjectType.ELLIPSE;
  params: EllipseWidgetParamsType;
}

export interface RectangleState {
  type: StoryObjectType.RECTANGLE;
  params: RectangleWidgetParamsType;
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

export interface StoryObject {
  id: string;
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
    rotate: number;
  };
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

export interface Story {
  id: string;
  objects: StoryObject[];
  status: StoryStatus;
  background: BackgroundType;
  positionIndex: number;
}

interface StoryState extends Story {
  lastIndex: number;
  selectedObject: string | null;
  viewWidgetSettings: boolean;
}

const initialState: StoryState = {
  id: '0',
  objects: [],
  status: StoryStatus.DRAFT,
  lastIndex: 0,
  selectedObject: null,
  viewWidgetSettings: false,
  background: { type: 'color', value: '#4A90E2' },
  positionIndex: 1
};

export const editorSlice = createSlice({
  name: 'editor',
  initialState,
  reducers: {
    init: (state, action: PayloadAction<StoryState>) => {
      state = action.payload;
    },
    pushObject: (state, action) => {
      const newId = state.lastIndex + 1;
      state.objects.push({
        ...action.payload,
        id: newId
      });
      state.lastIndex += 1;
    },
    removeObject: (state) => {
      state.objects = state.objects.filter(({ id }) => id !== state.selectedObject);
    },
    updateObject: (state, action) => {
      state.objects = state.objects.map((object) => {
        if (object.id === action.payload.id) {
          return {
            ...object,
            ...action.payload
          };
        }

        return object;
      });
    },
    selectObject: (state, action: PayloadAction<StoryState['selectedObject']>) => {
      state.selectedObject = action.payload;
    },
    setViewWidgetSettings: (state, action: PayloadAction<StoryState['viewWidgetSettings']>) => {
      state.viewWidgetSettings = action.payload;
    },
    discardSelect: (state) => {
      state.selectedObject = null;
    },
    changeBackground: (state, action) => {
      state.background = action.payload;
    }
  }
});

export default editorSlice;
