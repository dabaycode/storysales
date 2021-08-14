interface AuthData {
  user: {
    id: string;
    fullName: string;
  };
  token: {
    access: string;
    refresh: string;
    expirationTime: string;
  };
}

export class Auth {
  static getFromStorage(): AuthData {
    const data = JSON.parse(localStorage.getItem('auth') as string);

    return {
      user: {
        id: data.user.id,
        fullName: data.user.fullName
      },
      token: {
        access: data.access_token,
        refresh: data.refresh_token,
        expirationTime: data.expiration_time
      }
    };
  }

  static get user() {
    return Auth.getFromStorage().user;
  }
}
