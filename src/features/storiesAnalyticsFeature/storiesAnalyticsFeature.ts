// import { Story, StoryStatus } from '@features';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { Story } from '../stories/types';
import { StoriesGroup, StoriesGroupState } from './types';

const convertFromRaw = (raw: any): Story => ({
  id: raw.id,
  createdAt: raw.created_at,
  widgets: raw.story_data.widgets ? [...raw.story_data.widgets] : [],
  background: raw.story_data.background || { type: 'color', value: '#ffffff' },
  status: raw.status,
  position: raw.position
});

const initialState: StoriesGroupState = {
  data: null,
  currentStory: null,
  status: 'idle'
};

export const storiesAnalyticsGroupSlice = createSlice({
  name: 'storiesAnalyticsGroup',
  initialState,
  reducers: {
    init: (state, action: PayloadAction<StoriesGroup | null>) => {
      state.data = action.payload;
      state.status = 'loaded';
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    setCurrentStory: (state, action: PayloadAction<Story | null>) => {
      state.currentStory = action.payload;
    }
  }
});

export const fetchAnalyticsStoriesGroup = createAsyncThunk(
  'storiesAnalyticsGroup/fetchStoriesGroup',
  async (params: { appId: string; groupId: string }, { dispatch }) => {
    dispatch(storiesAnalyticsGroupSlice.actions.setStatus('pending'));

    const groupResponse = await API.groups.get(params);
    const storiesResponse = await API.stories.getList(params);

    if (groupResponse.data.data && storiesResponse.data.data) {
      const group = groupResponse.data.data;
      const stories = storiesResponse.data.data;

      dispatch(
        storiesAnalyticsGroupSlice.actions.init({
          id: group.id,
          title: group.title,
          image: group.image_url,
          stories: stories.map(convertFromRaw),
          startDate: group.start_time,
          endDate: group.end_time,
          active: group.active
        })
      );
    }
  }
);
