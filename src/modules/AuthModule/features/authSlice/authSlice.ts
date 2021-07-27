import { createSlice } from '@reduxjs/toolkit';

interface AuthData {
  accessToken: string;
  expirationTime: string;
  refreshToken: string;
}

interface AuthState {
  isAuth: boolean;
  token?: AuthData;
}

const initialState: AuthState = {
  isAuth: false
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {}
});
