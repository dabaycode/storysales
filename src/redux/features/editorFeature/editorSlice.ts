import { createSlice } from '@reduxjs/toolkit';

// eslint-disable-next-line no-shadow
export enum StoryObjectType {
  RECTANGLE = 'RECTANGLE'
}

export interface StoryObject {
  id: number;
  type?: StoryObjectType;
  position: {
    left: string;
    top: string;
    width: string;
    height: string;
    rotation: string;
  };
  size: {
    width: number;
    height: number;
  };
  rotate: number;
}

interface State {
  objects: StoryObject[];
  lastIndex: number;
  selectedObject: number | null;
}

const initialState: State = {
  objects: [],
  lastIndex: 0,
  selectedObject: null
};

const editorSlice = createSlice({
  name: 'editor',
  initialState,
  reducers: {
    pushObject: (state, action) => {
      const newId = state.lastIndex + 1;
      state.objects.push({
        id: newId,
        ...action.payload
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
    }
  }
});

export default editorSlice;
