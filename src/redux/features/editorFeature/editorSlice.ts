import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BackgroundType, ShapeWidgetParamsType } from '@pages';
import { TextWidgetParamsType } from '../../../pages/EditorPage/_components/widgets/TextWidget/_types';

// eslint-disable-next-line no-shadow
export enum StoryObjectType {
  RECTANGLE = 'RECTANGLE',
  ELLIPSE = 'ELLIPSE',
  TEXT = 'TEXT'
}

export interface RectangleState {
  type: StoryObjectType.RECTANGLE;
  style: ShapeWidgetParamsType;
}

export interface EllipseState {
  type: StoryObjectType.ELLIPSE;
  style: ShapeWidgetParamsType;
}

export interface TextState {
  type: StoryObjectType.TEXT;
  style: TextWidgetParamsType;
}

export interface StoryObject {
  id: number;
  position: {
    left: number;
    top: number;
    width: number;
    height: number;
    rotate: number;
  };
  content: RectangleState | EllipseState | TextState;
}

interface State {
  objects: StoryObject[];
  lastIndex: number;
  selectedObject: number | null;
  viewWidgetSettings: boolean;
  background: BackgroundType;
}

const initialState: State = {
  objects: [],
  lastIndex: 0,
  selectedObject: null,
  viewWidgetSettings: false,
  background: { type: 'color', value: '#ffffff' }
};

const editorSlice = createSlice({
  name: 'editor',
  initialState,
  reducers: {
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
    selectObject: (state, action: PayloadAction<State['selectedObject']>) => {
      state.selectedObject = action.payload;
    },
    setViewWidgetSettings: (state, action: PayloadAction<State['viewWidgetSettings']>) => {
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
