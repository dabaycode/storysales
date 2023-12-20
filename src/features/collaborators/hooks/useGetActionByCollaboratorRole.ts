import { MessageTypes, informSlice } from '@features/inform';
import { useAppDispatch } from '@store';
import { App } from '@features/appsManagerSlice';
import { useTranslation } from 'react-i18next';
import { AccesibleFeaturesByCollaboratorRole, AppCollaborationFeatures } from '../consts';
import { CollabaratorRole } from '../types';

export const useGetActionByCollaboratorRole = (app?: App) => {
  const { t } = useTranslation();

  const dispatch = useAppDispatch();

  const collaboratorRole = app ? app.collaboratorRole : CollabaratorRole.OWNER;

  return (feature: AppCollaborationFeatures, action: (params?: any) => void) => {
    if (AccesibleFeaturesByCollaboratorRole[collaboratorRole][feature]) {
      action();
    } else {
      dispatch(
        informSlice.actions.addMessage({
          type: MessageTypes.DONT_HAVE_ACCESS,
          text: t('notification.subscription.dontHaveAccessCollaboratorRole')
        })
      );
    }
  };
};
