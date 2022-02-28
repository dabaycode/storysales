import { Story, StoryStatus } from '@features';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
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
    addStory: (state, action: PayloadAction<Story>) => {
      // @ts-ignore
      state.data?.stories.push(action.payload);
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    changeStoryPosition: (state, action: PayloadAction<{ id: string; position: number }>) => {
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
    changeStoryStatus: (state, action: PayloadAction<{ id: string; status: StoryStatus }>) => {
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

    const groupResponse = await API.groups.get(params);
    const storiesResponse = await API.stories.getList(params);

    if (groupResponse.data.data && storiesResponse.data.data) {
      const group = groupResponse.data.data;
      const stories = storiesResponse.data.data;

      dispatch(
        storiesGroupSlice.actions.init({
          id: group.id,
          title: group.title.en,
          image: group.image_url.en,
          stories: stories.map((story: any) => ({
            ...story,
            storyData: story.story_data.en
          })),
          startDate: group.start_time,
          endDate: group.end_time,
          active: group.active
        })
      );
    }
  }
);

export const fetchCreateStory2 = createAsyncThunk(
  'storiesGroup/fetchCreateStory',
  async (params: { appId: string; groupId: string }, { dispatch }) => {
    const {
      data: { data, error }
    } = await API.stories.create(params);

    if (data && !error) {
      dispatch(
        storiesGroupSlice.actions.addStory({
          ...data,
          storyData: data.story_data.en
        })
      );
    }
  }
);
