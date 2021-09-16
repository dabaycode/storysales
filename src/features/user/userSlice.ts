import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { API } from '@services';
import { State } from './types';

const initialState: State = {
  user: {
    email: null,
    isEmailConfirmed: false
  }
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    init: (state, action: PayloadAction<State>) => {
      state = action.payload;
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.user.email = action.payload;
    },
    setEmailConfirmStatus: (state, action: PayloadAction<boolean>) => {
      state.user.isEmailConfirmed = action.payload;
    }
  }
});

export default userSlice;
