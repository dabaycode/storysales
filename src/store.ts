import { configureStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import { reducer as reduxFormReducer } from 'redux-form';
import { informSlice } from '@features';
import { collaboratorsSlice } from './features';
import { groupsListSlice } from './features/groupsListFeature';
import { appsManagerSlice } from './features/appsManagerSlice';
import editorSlice from './features/editorFeature/editorSlice';
import { userSlice } from './features/user';
import { storiesGroupSlice } from './features/storiesGroupFeature/storiesGroupSlice';

const store = configureStore({
  reducer: {
    form: reduxFormReducer,
    user: userSlice.reducer,
    editor: editorSlice.reducer,
    inform: informSlice.reducer,
    appManager: appsManagerSlice.reducer,
    groupsList: groupsListSlice.reducer,
    storiesGroup: storiesGroupSlice.reducer,
    collaborators: collaboratorsSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();

export default store;
