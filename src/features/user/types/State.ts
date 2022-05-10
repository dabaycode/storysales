type uiLocale = {
  id: string;
  name: string;
};

export interface State {
  uiLocales: uiLocale[];
  user: {
    name: string | null;
    email: string | null;
    isEmailConfirmed: boolean;
    locale: string;
  };
}
