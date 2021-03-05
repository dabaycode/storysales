import { makeObservable, action, extendObservable } from 'mobx';
import { ApiService, getAsincAction } from '@utils';

const AUTH_PREFIX = '/api/v1/auth';

//   @computed get nickName() {
//     return `${this.firstName} - ${this.age}`;
//   }

class AuthStore {
  isLoading: boolean | undefined;

  user: any = null;

  constructor() {
    extendObservable(this, { isLoading: false });

    makeObservable(this, {
      login: action,
      refreshToken: action,
      registration: action,
      startLoading: action.bound,
      stopLoading: action.bound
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

  login(body: any) {
    getAsincAction({
      startAction: this.startLoading,
      stopAction: this.stopLoading,
      callback: (data: any) => {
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
      callback: (data: any) => {
        ApiService.setToken(data);
      },
      request: () =>
        ApiService.post({
          url: `${AUTH_PREFIX}/refresh`
        })
    });
  }

  registration(body: any) {
    getAsincAction({
      startAction: this.startLoading,
      stopAction: this.stopLoading,
      callback: (data: any) => {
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

  resetPassword(body: any) {
    getAsincAction({
      startAction: this.startLoading,
      stopAction: this.stopLoading,
      callback: (data: any) => {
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

  newPassword(body: any) {
    getAsincAction({
      startAction: this.startLoading,
      stopAction: this.stopLoading,
      callback: (data: any) => {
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
