import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { StoriesGroupBase } from '../storiesGroupFeature/types';

interface State {
  groups: StoriesGroupBase[];
  current: StoriesGroupBase['id'] | null;
}

const initialState: State = {
  groups: [],
  current: null
};

export const groupsListSlice = createSlice({
  name: 'groupsList',
  initialState,
  reducers: {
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
  async (params: { name: string; image: File; appId: string }, { dispatch }) => {
    const { data } = await API.groups.create(params);

    if (data.data && !data.error) {
      dispatch(
        groupsListSlice.actions.create({
          id: data.id,
          name: params.name,
          image: data.image
        })
      );
    }
  }
);
