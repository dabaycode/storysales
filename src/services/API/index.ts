import axios from 'axios';
import { Auth } from '@utils';

export const API = {
  apps: {
    async create() {
      axios({
        method: 'post',
        url: '/apps',
        data: {
          user_id: Auth.user.id,
          ios_app_id: 'ios_app_id',
          android_app_id: 'android_app_id',
          share: false,
          sdk_token: 'sdk_token',
          setting_ios: { data: 'setting_ios' },
          setting_android: {}
        }
      }).then((response) => {});
    }
  }
};
