import { makeObservable, action, observable, extendObservable } from 'mobx';
import { ApiService, getAsincAction } from 'utils';

const AUTH_PREFIX = '/api/v1/auth';

//   @computed get nickName() {
//     console.log('here');
//     return `${this.firstName} - ${this.age}`;
//   }

class AuthStore {
  isLoading: boolean;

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
    console.log(this);
    this.isLoading = true;
  }

  stopLoading() {
    this.isLoading = false;
  }

  // Async actions

  login(body) {
    // console.clear();
    // console.log(body);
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
