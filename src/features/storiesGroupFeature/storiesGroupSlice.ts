import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { StoryStatus } from '../editorFeature/editorSlice';
import { StoriesGroup, StoriesGroupState } from './types';

const initialState: StoriesGroupState = {
  data: null
};

export const storiesGroupSlice = createSlice({
  name: 'storiesGroup',
  initialState,
  reducers: {
    init: (state, action: PayloadAction<StoriesGroup>) => {
      state.data = action.payload;
    },
    changeStoryPosition: (state, action: PayloadAction<{ id: number; position: number }>) => {
      if (state.data !== null) {
        state.data = {
          ...state.data,
          stories: state.data.stories.map((story) =>
            story.id === action.payload.id
              ? { ...story, positionIndex: action.payload.position }
              : story
          )
        };
      }
    },
    changeStoryStatus: (state, action: PayloadAction<{ id: number; status: StoryStatus }>) => {
      if (state.data !== null) {
        state.data = {
          ...state.data,
          stories: state.data.stories.map((story) =>
            story.id === action.payload.id ? { ...story, status: action.payload.status } : story
          )
        };
      }
    }
  }
});

export const fetchStoriesGroup = createAsyncThunk(
  'storiesGroup/fetchStoriesGroup',
  async (params: { appId: string; groupId: string }, { dispatch }) => {
    // TODO: Заменить
    dispatch(
      storiesGroupSlice.actions.init({
        id: 'awdawdawd',
        name: 'My group',
        image: 'https://loremflickr.com/64/64',
        stories: [],
        startDate: new Date().getTime(),
        endDate: new Date().getTime() + 1000 * 3600 * 24
      })
    );
  }
);
