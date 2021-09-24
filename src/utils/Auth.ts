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
  static check(): boolean {
    return localStorage.getItem(AUTH_STORAGE_KEY) !== null;
  }

  static getStorage(): AuthData | null {
    if (localStorage.getItem(AUTH_STORAGE_KEY)) {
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

    return null;
  }

  static setStorage(data: object) {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(data) as string);
  }

  static get user() {
    const storage = Auth.getStorage();
    if (storage) {
      return storage.user;
    }

    return null;
  }

  static get accessToken() {
    const storage = Auth.getStorage();

    if (storage) {
      return storage.accessToken;
    }

    return null;
  }
}
