import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { useParams } from 'react-router-dom';
import { App } from '@features';

export const useGetCurrentApp = () => {
  const { appId } = useParams<{ appId: string }>();

  const app = useSelector((store: RootState) => store.appManager);
  const currentAppId = appId ?? app.current;
  const currentApp = app.appsList.find((app: App) => app.id === currentAppId);

  return currentApp;
};
