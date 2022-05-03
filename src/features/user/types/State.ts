export interface State {
  user: {
    name: string | null;
    email: string | null;
    isEmailConfirmed: boolean;
    locale: string;
  };
}
