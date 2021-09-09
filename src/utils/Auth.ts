const AUTH_STORAGE_KEY = 'auth';

interface AuthData {
  user: {
    id: string;
    fullName: string;
  };
  accessToken: string;
  refreshToken: string;
  expirationTime: string;
}

export class Auth {
  static getStorage(): AuthData {
    const data = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) as string);

    return {
      user: {
        id: data.user.id,
        fullName: data.user.full_name
      },
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expirationTime: data.expiration_time
    };
  }

  static setStorage(data: object) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data) as string);
  }

  static get user() {
    return Auth.getStorage().user;
  }

  static get accessToken() {
    return Auth.getStorage().accessToken;
  }
}
