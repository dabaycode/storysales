import { RootState } from '@store';
import { useSelector } from 'react-redux';

export const useIsDefaultLanguageChoosen = () => {
  const app = useSelector((store: RootState) => store.appManager);

  if (app.appLocalization && app.currentLocale) {
    return app.currentLocale === app.appLocalization.default;
  }

  return false;
};
