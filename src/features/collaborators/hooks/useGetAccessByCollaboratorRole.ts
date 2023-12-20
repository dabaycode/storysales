import { App } from '@features/appsManagerSlice';
import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { AccesibleFeaturesByCollaboratorRole, AppCollaborationFeatures } from '../consts';

export const useGetAccessByCollaboratorRole = ({
  feature,
  app
}: {
  feature: AppCollaborationFeatures;
  app?: App;
}) => {
  const user = useSelector((store: RootState) => store.user.user);

  if (!app) {
    return false;
  }

  if (app.ownerId === user.id) {
    return true;
  }

  if (AccesibleFeaturesByCollaboratorRole[app.collaboratorRole][feature]) return true;

  return false;
};
