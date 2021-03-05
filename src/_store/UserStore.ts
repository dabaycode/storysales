import { makeObservable, action, extendObservable } from 'mobx';
import { ApiService, getAsincAction } from '@utils';

const USER_API_PREFIX = '/api/v1/user';

class UserStore {
  isLoading: boolean | undefined;

  userInfo: string | undefined;

  constructor() {
    extendObservable(this, { isLoading: false, userInfo: null });

    makeObservable(this, {
      getUserInfo: action,
      setUserInfo: action,
      startLoadingUserInfo: action,
      stopLoadingUserInfo: action
    });
  }

  // Sync actions

  startLoadingUserInfo() {
    this.isLoading = true;
  }

  stopLoadingUserInfo() {
    this.isLoading = false;
  }

  setUserInfo(data: any) {
    this.userInfo = data;
  }

  // Async actions

  getUserInfo(body: any) {
    getAsincAction({
      startAction: this.startLoadingUserInfo,
      stopAction: this.stopLoadingUserInfo,
      callback: (data: any) => {
        this.setUserInfo(data);
      },
      request: () =>
        ApiService.post({
          url: `${USER_API_PREFIX}/get-info`
        })
    });
  }
}

export const userStore = new UserStore();
