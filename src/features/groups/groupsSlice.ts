import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';

export interface GroupItem {
  id: string;
  appId: string;
  active: boolean;
  createdAt?: string;
  dynamicSegmentation?: object;
  endTime: string;
  imageUrl: string;
  startTime: string;
  staticSegmentation: object;
  targetLimit: object;
  title: string;
  updatedAt: string;
  userId: string;
}

export const convertGroup = (data: any): GroupItem => ({
  id: data.id,
  appId: data.app_id,
  active: data.active,
  createdAt: data.created_at,
  dynamicSegmentation: data.dynamic_segmentation,
  endTime: data.end_time,
  imageUrl: data.image_url,
  startTime: data.start_time,
  staticSegmentation: data.static_segmentation,
  targetLimit: data.target_limit,
  title: data.title,
  updatedAt: data.updated_at,
  userId: data.user_id
});

type LoadingStatusType = 'idle' | 'pending' | 'loaded';

interface GroupsState {
  list: GroupItem[];
  status: LoadingStatusType;
  current: GroupItem['id'] | null;
}

const initialState: GroupsState = {
  list: [],
  status: 'idle',
  current: null
};

export const groupSlice = createSlice({
  name: 'groups',
  initialState,
  reducers: {
    reset: () => initialState,
    init: (state, action: PayloadAction<GroupItem[]>) => {
      state.list = action.payload;
      state.status = 'loaded';
    },
    setStatus: (state, action: PayloadAction<LoadingStatusType>) => {
      state.status = action.payload;
    },
    select: (state, action: PayloadAction<string>) => {
      state.current = action.payload;
    },
    create: (state, action: PayloadAction<GroupItem>) => {
      state.list.push(action.payload);
    },
    remove: (state, action: PayloadAction<string>) => {
      const findIndex = state.list.findIndex(({ id }) => id === action.payload);
      state.list.splice(findIndex, 1);
    },
    update: (state, action: PayloadAction<GroupItem>) => {
      state.list = state.list.map((group) =>
        group.id === action.payload.id ? action.payload : group
      );
    }
  }
});

export const fetchGetGroupsList = createAsyncThunk(
  'groups/fetchGetGroupsList',
  async (params: { appId: string }, { dispatch }) => {
    const {
      data: { data, error }
    } = await API.groups.getList(params);

    if (data && !error) {
      dispatch(groupSlice.actions.create(data.map(convertGroup)));
    }
  }
);

export const fetchCreateGroup = createAsyncThunk(
  'groups/fetchCreateGroup',
  async (params: { name: string; image: File; appId: string }, { dispatch }) => {
    const {
      data: { data, error }
    } = await API.groups.create(params);

    if (data && !error) {
      dispatch(groupSlice.actions.create(convertGroup(data)));
    }
  }
);

export const fetchUpdateGroup = createAsyncThunk(
  'groups/fetchUpdateGroup',
  async (params: any, { dispatch }) => {
    const {
      data: { data, error }
    } = await API.groups.update(params);

    if (data && !error) {
      dispatch(groupSlice.actions.update(convertGroup(data)));
    }
  }
);

export const fetchRemoveGroup = createAsyncThunk(
  'groups/fetchRemoveGroup',
  async (params: { groupId: string; appId: string }, { dispatch }) => {
    const {
      data: { data, error }
    } = await API.groups.remove(params);

    if (data === 'ok' && !error) {
      dispatch(groupSlice.actions.remove(params.groupId));
    }
  }
);
