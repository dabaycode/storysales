type uiLocale = {
  id: string;
  name: string;
};

export enum UserRole {
  ADMIN = 'admin',
  MEMBER = 'member'
}

export interface State {
  uiLocales: uiLocale[];
  user: {
    id: string | null;
    name: string | null;
    email: string | null;
    isEmailConfirmed: boolean;
    locale: string;
    role: UserRole;
  };
  status: 'idle' | 'loading' | 'loaded';
}
