import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { StoryStatus } from '../editorFeature/editorSlice';
import { StoriesGroup, StoriesGroupState } from './types';

const initialState: StoriesGroupState = {
  data: null,
  status: 'idle'
};

export const storiesGroupSlice = createSlice({
  name: 'storiesGroup',
  initialState,
  reducers: {
    init: (state, action: PayloadAction<StoriesGroup | null>) => {
      state.data = action.payload;
      state.status = 'loaded';
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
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
    dispatch(storiesGroupSlice.actions.setStatus('pending'));

    const {
      data: { data, error }
    } = await API.groups.get(params);

    if (data && !error) {
      dispatch(
        storiesGroupSlice.actions.init({
          id: data.id,
          title: data.title,
          image: data.image_url,
          stories: [],
          startDate: data.start_time,
          endDate: data.end_time,
          active: data.active
        })
      );
    }
  }
);
