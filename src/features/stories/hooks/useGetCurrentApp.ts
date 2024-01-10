import { useSelector } from 'react-redux';
import { RootState } from '@store';
import { useParams } from 'react-router-dom';
import { App } from '@features';

export const useGetCurrentApp = () => {
  const { appId } = useParams<{ appId: string }>();

  const app = useSelector((store: RootState) => store.appManager);

  if (app.current) {
    return app.current;
  }

  const currentApp = app.appsList.find((app: App) => app.id === appId);

  return currentApp;
};
