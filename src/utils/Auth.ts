import axios from 'axios';

const AUTH_STORAGE_KEY = 'auth';

interface AuthData {
  user: {
    id: string;
    fullName: string;
    email: string;
  };
  accessToken: string;
  refreshToken: string;
  expirationTime: string;
}

export class Auth {
  static get check(): boolean {
    return localStorage.getItem(AUTH_STORAGE_KEY) !== null;
  }

  static get storage(): AuthData | null {
    if (localStorage.getItem(AUTH_STORAGE_KEY)) {
      const data = JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY) as string);

      return {
        user: {
          id: data.user.id,
          fullName: data.user.full_name,
          email: data.user.email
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
    const storage = Auth.storage;
    if (storage) {
      return storage.user;
    }

    return null;
  }

  static get accessToken() {
    const storage = Auth.storage;

    if (storage) {
      return storage.accessToken;
    }

    return null;
  }

  static refreshAccessToken() {
    if (Auth.storage && new Date(Auth.storage.expirationTime).getTime() < new Date().getTime()) {
      axios({
        method: 'post',
        url: '/auth/refresh',
        data: {
          refresh_token: Auth.storage.refreshToken
        }
      }).then((response: any) => {
        if (!response.data.error) {
          const accessData = {
            access_token: response.data.data.access_token,
            expiration_time: response.data.data.expiration_time,
            refresh_token: response.data.data.refresh_token
          };

          if (Auth.storage) {
            const newAuthData = {
              user: {
                id: Auth.storage.user.id,
                full_name: Auth.storage.user.fullName,
                email: Auth.storage.user.email
              },
              ...accessData
            };

            Auth.setStorage(newAuthData);
          }

          axios.defaults.headers.common = {
            Authorization: `Bearer ${response.data.data.access_token}`
          };
        }
      });
    }
  }
}
