import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { StoriesGroupBase } from '../storiesGroupFeature/types';

interface State {
  groups: StoriesGroupBase[];
  current: number | null;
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
    select: (state, action: PayloadAction<number>) => {
      state.current = action.payload;
    },
    remove: (state, action: PayloadAction<number>) => {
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
  async (group: StoriesGroupBase, { dispatch }) => {
    dispatch(groupsListSlice.actions.create(group));
  }
);
