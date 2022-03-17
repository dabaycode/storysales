import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { informSlice } from '@features';
import { StoriesGroupBase } from '@features/storiesGroupFeature/types';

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
  async (
    params: { name: string; image: Blob | null; appId: string; startTime: string },
    { dispatch }
  ) => {
    const storageData = await API.storage.create({ file: params.image });

    if (storageData && storageData.data && !storageData.data.error) {
      const { data } = await API.groups.create({
        appId: params.appId,
        image: storageData.data.data.file_url,
        fileId: storageData.data.data.id,
        name: params.name,
        startTime: params.startTime
      });

      if (data.data && !data.error) {
        dispatch(
          groupsListSlice.actions.create({
            id: data.data.id,
            title: data.data.title.en,
            image: data.data.image_url.en,
            fileId: data.data.file_id,
            startDate: data.data.start_time,
            endDate: data.data.end_time
            // storageId: storageData.data.id
          })
        );
      }
    }
  }
);

export const fetchDeleteGroup = createAsyncThunk(
  'groupsList/fetchDeleteGroup',
  async (params: { groupId: string; appId: string }, { dispatch }) => {
    const { data } = await API.groups.remove(params);

    if (data.data && !data.error) {
      dispatch(groupsListSlice.actions.remove(params.groupId));
      dispatch(
        informSlice.actions.addMessage({
          type: 'success',
          text: 'The group has been deleted.'
        })
      );
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: 'error',
          text: 'An error has occurred. The group has not been deleted.'
        })
      );
    }
  }
);

export const fetchUpdateGroup = createAsyncThunk(
  'groupsList/fetchUpdateGroup',
  async (params: any, { dispatch }) => {
    let storageData;

    if (params.image) {
      storageData = await API.storage.create({ file: params.image });
    }

    if ((storageData && storageData.data && !storageData.data.error) || !params.image) {
      const reqParams = params;

      if (storageData && storageData.data) {
        reqParams.image = storageData.data.data.file_url;
      }

      const { data } = await API.groups.update(reqParams);

      if (data.data && !data.error) {
        dispatch(
          groupsListSlice.actions.update({
            id: data.data.id,
            title: data.data.title.en,
            image: data.data.image_url.en,
            startDate: data.data.start_time,
            endDate: data.data.end_time
          })
        );

        dispatch(
          informSlice.actions.addMessage({
            type: 'success',
            text: 'The group has been updated.'
          })
        );
      } else {
        dispatch(
          informSlice.actions.addMessage({
            type: 'error',
            text: 'An error has occurred. The group has not been updated.'
          })
        );
      }
    }
  }
);

export const fetchGroupsList = createAsyncThunk(
  'groupsList/fetchGroupsList',
  async (params: { appId: string }, { dispatch }) => {
    dispatch(groupsListSlice.actions.setStatus('pending'));

    const { data } = await API.groups.getList(params);

    if (data.data && !data.error) {
      dispatch(
        groupsListSlice.actions.init({
          appId: params.appId,
          groups: data.data.map((group: any) => ({
            id: group.id,
            title: group.title.en,
            image: group.image_url.en
          }))
        })
      );
    }
  }
);
