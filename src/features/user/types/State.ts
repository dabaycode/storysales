type uiLocale = {
  id: string;
  name: string;
};

export interface State {
  uiLocales: uiLocale[];
  user: {
    id: string | null;
    name: string | null;
    email: string | null;
    isEmailConfirmed: boolean;
    locale: string;
  };
  status: 'idle' | 'loading' | 'loaded';
}
