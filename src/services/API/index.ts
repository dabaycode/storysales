import axios from 'axios';
import { Auth } from '@utils';

export const API = {
  apps: {
    create(params: { android: string | null; ios: string | null; name: string }) {
      return axios({
        method: 'post',
        url: '/apps',
        data: {
          user_id: Auth.user.id,
          ios_app_id: params.ios,
          android_app_id: params.android,
          title: params.name,
          share: false,
          sdk_token: 'sdk_token',
          setting_ios: {},
          setting_android: {}
        }
      });
    },
    getList() {
      return axios({
        method: 'get',
        url: '/apps'
      });
    }
  }
};
