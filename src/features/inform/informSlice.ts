import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { State, Message } from './types';

const initialState: State = {
  messages: []
};

export const informSlice = createSlice({
  name: 'inform',
  initialState,
  reducers: {
    init: (state, action: PayloadAction<State>) => {
      state = action.payload;
    },
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload);
    },
    removeMessage: (state, action: PayloadAction<number>) => {
      const index = action.payload;
      state.messages.splice(index, 1);
    }
  }
});

export default informSlice;
