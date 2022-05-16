import {
  appsManagerSlice,
  collaboratorsSlice,
  fontsSlice,
  groupsAnalyticsFeature,
  groupsListSlice,
  informSlice,
  storiesAnalyticsGroupSlice,
  storiesGroupSlice,
  storiesSlice,
  userSlice
} from '@features';
import { groupSlice } from '@features/groups';
import { Auth } from '@utils';

export const logout = (dispatch: any) => {
  dispatch(userSlice.actions.reset());
  dispatch(storiesSlice.actions.reset());
  dispatch(groupSlice.actions.reset());
  dispatch(groupsListSlice.actions.reset());
  dispatch(storiesGroupSlice.actions.reset());
  dispatch(appsManagerSlice.actions.reset());
  dispatch(collaboratorsSlice.actions.reset());
  dispatch(groupsAnalyticsFeature.actions.reset());
  dispatch(informSlice.actions.reset());
  dispatch(fontsSlice.actions.reset());
  dispatch(storiesAnalyticsGroupSlice.actions.reset());

  Auth.clear();
};
