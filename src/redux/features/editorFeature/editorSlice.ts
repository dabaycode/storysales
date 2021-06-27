import { createSlice } from '@reduxjs/toolkit';
import { ShapeWidgetParamsType } from '@pages';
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
}

const initialState: State = {
  objects: [],
  lastIndex: 0,
  selectedObject: null,
  viewWidgetSettings: false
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
      // eslint-disable-next-line no-param-reassign
      state.lastIndex += 1;
    },
    removeObject: (state, action) => {},
    updateObject: (state, action) => {
      // eslint-disable-next-line no-param-reassign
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
    selectObject: (state, action) => {
      // eslint-disable-next-line no-param-reassign
      state.selectedObject = action.payload;
    },
    setViewWidgetSettings: (state, action) => {
      // eslint-disable-next-line no-param-reassign
      state.viewWidgetSettings = action.payload;
    }
  }
});

export default editorSlice;
