import { configureStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import { reducer as reduxFormReducer } from 'redux-form';
import { appsManagerSlice } from '../pages/DashboardPage/features/appsManagerSlice';
import editorSlice from './features/editorFeature/editorSlice';

const store = configureStore({
  reducer: {
    editor: editorSlice.reducer,
    appManager: appsManagerSlice.reducer,
    form: reduxFormReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();

export default store;
