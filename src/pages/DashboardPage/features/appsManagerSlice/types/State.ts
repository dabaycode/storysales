import { AppShort } from './App';

export interface State {
  appsList: AppShort[];
  appsListCurrent: AppShort['id'] | null;
}
