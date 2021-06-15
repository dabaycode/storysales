import { configureStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import editorSlice from './features/editorFeature/editorSlice';

const store = configureStore({
  reducer: {
    editor: editorSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();

export default store;
