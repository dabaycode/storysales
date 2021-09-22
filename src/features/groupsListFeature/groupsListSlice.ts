import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { any } from 'prop-types';
import { StoriesGroupBase } from '../storiesGroupFeature/types';

interface State {
  groups: StoriesGroupBase[];
  current: StoriesGroupBase['id'] | null;
  status: string;
  appId: string | null;
}

const initialState: State = {
  groups: [],
  current: null,
  status: 'idle',
  appId: null
};

export const groupsListSlice = createSlice({
  name: 'groupsList',
  initialState,
  reducers: {
    init: (state, action: PayloadAction<{ groups: StoriesGroupBase[]; appId: string }>) => {
      state.groups = action.payload.groups;
      state.appId = action.payload.appId;
      state.status = 'loaded';
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
    },
    create: (state, action: PayloadAction<StoriesGroupBase>) => {
      state.groups.push(action.payload);
    },
    select: (state, action: PayloadAction<string>) => {
      state.current = action.payload;
    },
    remove: (state, action: PayloadAction<string>) => {
      const findIndex = state.groups.findIndex(({ id }) => id === action.payload);
      state.groups.splice(findIndex, 1);
    },
    update: (state, action: PayloadAction<StoriesGroupBase>) => {
      state.groups = state.groups.map((group) =>
        group.id === action.payload.id ? action.payload : group
      );
    }
  }
});

export const fetchCreateGroup = createAsyncThunk(
  'groupsList/fetchCreateGroup',
  async (params: { name: string; image: Blob | null; appId: string }, { dispatch }) => {
    const storageData = await API.storage.create({ file: params.image });

    if (storageData.data && !storageData.data.error) {
      const { data } = await API.groups.create({
        appId: params.appId,
        image: storageData.data.data.file_url,
        name: params.name
      });

      if (data.data && !data.error) {
        dispatch(
          groupsListSlice.actions.create({
            id: data.data.id,
            title: data.data.title,
            image: data.data.image_url
            // storageId: storageData.data.id
          })
        );
      }
    }
  }
);

export const fetchGroupsList = createAsyncThunk(
  'groupsList/fetchGroupsList',
  async (params: { appId: string }, { dispatch }) => {
    dispatch(groupsListSlice.actions.setStatus('pendind'));

    const { data } = await API.groups.getList(params);

    if (data.data && !data.error) {
      dispatch(
        groupsListSlice.actions.init({
          appId: params.appId,
          groups: data.data.map((group: any) => ({
            id: group.id,
            title: group.title,
            image: group.image_url
          }))
        })
      );
    }
  }
);
