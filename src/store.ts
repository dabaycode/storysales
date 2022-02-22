import { configureStore } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import { reducer as reduxFormReducer } from 'redux-form';
import { fontsSlice } from '@features/fonts';
import { storiesAnalyticsGroupSlice } from './features/storiesAnalyticsFeature';
import { groupsAnalyticsFeature } from './features/groupsAnalyticsFeature';
import { informSlice } from './features/inform';
import { collaboratorsSlice } from './features';
import { groupsListSlice } from './features/groupsListFeature';
import { appsManagerSlice } from './features/appsManagerSlice';
import { storiesSlice } from './features/stories';
import { userSlice } from './features/user';
import { storiesGroupSlice } from './features/storiesGroupFeature/storiesGroupSlice';

const store = configureStore({
  reducer: {
    form: reduxFormReducer,
    user: userSlice.reducer,
    inform: informSlice.reducer,
    appManager: appsManagerSlice.reducer,
    groupsList: groupsListSlice.reducer,
    storiesGroup: storiesGroupSlice.reducer,
    storiesAnalyticsGroup: storiesAnalyticsGroupSlice.reducer,
    groupsAnalytic: groupsAnalyticsFeature.reducer,
    // collaborators: collaboratorsSlice.reducer,
    stories: storiesSlice.reducer,
    fonts: fontsSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();

export default store;
