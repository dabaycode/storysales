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
  },
  groups: {
    create(params: { appId: string; name: string; image: File }) {
      const formData = new FormData();

      formData.append('app_id', params.appId);
      formData.append('title', params.name);
      formData.append('image', params.image);
      formData.append('active', 'true');

      return axios({
        method: 'post',
        url: `/apps/${params.appId}/groups`,
        data: formData
      });
    },
    getList(params: { appId: string }) {
      return axios({
        method: 'post',
        url: `/apps/${params.appId}/groups`
      });
    }
  }
};
