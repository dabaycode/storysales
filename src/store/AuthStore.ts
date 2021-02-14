import { makeObservable, action, extendObservable, observable } from 'mobx';
import { ApiService, getAsincAction } from 'utils';

const AUTH_PREFIX = '/api/v1/auth';

//   @computed get nickName() {
//     console.log('here');
//     return `${this.firstName} - ${this.age}`;
//   }

class AuthStore {
  isLoading: boolean;

  user: any;

  constructor() {
    extendObservable(this, { isLoading: false, user: null });

    makeObservable(this, {
      isLoading: observable,
      login: action,
      refreshToken: action,
      registration: action,
      startLoading: action,
      stopLoading: action
    });
  }

  // Sync actions

  startLoading() {
    this.isLoading = true;
  }

  stopLoading() {
    this.isLoading = false;
  }

  // Async actions

  login(body) {
    getAsincAction({
      startAction: this.startLoading,
      stopAction: this.stopLoading,
      callback: (data) => {
        ApiService.setToken(data);
      },
      request: () =>
        ApiService.post({
          url: `${AUTH_PREFIX}/sing-in`,
          params: {
            body
          }
        })
    });
  }

  refreshToken() {
    getAsincAction({
      startAction: this.startLoading,
      stopAction: this.stopLoading,
      callback: (data) => {
        ApiService.setToken(data);
      },
      request: () =>
        ApiService.post({
          url: `${AUTH_PREFIX}/refresh-token`
        })
    });
  }

  registration(body) {
    getAsincAction({
      startAction: this.startLoading,
      stopAction: this.stopLoading,
      callback: (data) => {
        ApiService.setToken(data);
      },
      request: () =>
        ApiService.post({
          url: `${AUTH_PREFIX}/sing-up`,
          params: {
            body
          }
        })
    });
  }

  resetPassword(body) {
    getAsincAction({
      startAction: this.startLoading,
      stopAction: this.stopLoading,
      callback: (data) => {
        ApiService.setToken(data);
      },
      request: () =>
        ApiService.post({
          url: `${AUTH_PREFIX}/reset-password`,
          params: {
            body
          }
        })
    });
  }

  newPassword(body) {
    getAsincAction({
      startAction: this.startLoading,
      stopAction: this.stopLoading,
      callback: (data) => {
        ApiService.setToken(data);
      },
      request: () =>
        ApiService.post({
          url: `${AUTH_PREFIX}/new-password`,
          params: {
            body
          }
        })
    });
  }
}

export const authStore = new AuthStore();
