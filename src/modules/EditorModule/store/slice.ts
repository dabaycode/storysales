import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { StoryState, StoryStatus } from '@modules/EditorModule/types';

const initialState: StoryState = {
  id: 'string',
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
