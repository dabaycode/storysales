import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { Story } from '@features';
import { Auth } from '@utils';

export const API = {
  apps: {
    create(params: { android: string | null; ios: string | null; name: string; sdkToken: string }) {
      return axios({
        method: 'post',
        url: '/apps',
        data: {
          user_id: Auth.user ? Auth.user.id : '',
          ios_app_id: params.ios,
          android_app_id: params.android,
          title: params.name,
          share: false,
          sdk_token: params.sdkToken,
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
    },
    update(params: {
      id: string;
      title?: string;
      sdkToken?: string;
      iosAppId?: string;
      androidAppId?: string;
      settingAndroid?: any;
      settingIos?: any;
      share?: boolean;
    }) {
      return axios({
        method: 'put',
        url: `/apps/${params.id}`,
        data: {
          title: params.title,
          ios_app_id: params.iosAppId,
          setting_ios: params.settingIos,
          android_app_id: params.androidAppId,
          setting_android: params.settingAndroid,
          share: params.share
        }
      });
    },
    remove(params: { id: string }) {
      return axios({
        method: 'delete',
        url: `/apps/${params.id}`
      });
    }
  },
  groups: {
    create(params: {
      appId: string;
      name: string;
      image: File;
      startTime?: string;
      endTime?: string;
    }) {
      const reqParams = {
        app_id: params.appId,
        title: params.name,
        image_url: params.image,
        start_time: params.startTime ? `${params.startTime}` : '',
        end_time: params.endTime ? `${params.endTime}` : '',
        active: true
      };

      return axios({
        method: 'post',
        url: `/apps/${params.appId}/groups`,
        data: reqParams
      });
    },
    update(params: any) {
      const reqParams = {
        title: params.title,
        image_url: params.image,
        start_time: params.startTime ? `${params.startTime}` : '',
        end_time: params.endTime ? `${params.endTime}` : '',
        active: params.active
      };

      return axios({
        method: 'put',
        url: `/apps/${params.appId}/groups/${params.groupId}`,
        data: reqParams
      });
    },
    remove(params: { appId: string; groupId: string }) {
      return axios({
        method: 'delete',
        url: `/apps/${params.groupId}/groups/${params.appId}`
      });
    },
    get(params: { appId: string; groupId: string }) {
      return axios({
        method: 'get',
        url: `/apps/${params.groupId}/groups/${params.appId}`
      });
    },
    getList(params: { appId: string }) {
      return axios({
        method: 'get',
        url: `/apps/${params.appId}/groups`
      });
    }
  },
  stories: {
    create(params: { appId: string; groupId: string; story?: Story }) {
      return axios({
        method: 'post',
        url: `/apps/${params.appId}/groups/${params.groupId}/stories`,
        data: {
          background: 'string',
          position: params.story?.position || 1,
          status: 'draft',
          story_data: {
            widgets: params.story?.widgets || [],
            background: params.story?.background || ''
          }
        }
      });
    },
    getList(params: { appId: string; groupId: string }) {
      return axios({
        method: 'get',
        url: `/apps/${params.appId}/groups/${params.groupId}/stories`
      });
    },
    remove(params: { appId: string; groupId: string; storyId: string }) {
      return axios({
        method: 'delete',
        url: `/apps/${params.appId}/groups/${params.groupId}/stories/${params.storyId}`
      });
    },
    update(params: { appId: string; groupId: string; story: Story }) {
      const { appId, groupId, story } = params;

      return axios({
        method: 'put',
        url: `/apps/${appId}/groups/${groupId}/stories/${story.id}`,
        data: {
          background: 'null',
          position: story.position,
          statistic: {},
          status: story.status,
          story_data: {
            widgets: story.widgets,
            background: story.background
          }
        }
      });
    }
  },
  collabolators: {
    getList(params: { appId: string }) {
      return axios({
        method: 'get',
        url: `/apps/${params.appId}/collaborations`
      });
    },
    create(params: { appId: string; collaboratorEmail: string; role: string }) {
      return axios({
        method: 'post',
        url: `/apps/${params.appId}/collaborations`,
        data: {
          collaborator_email: params.collaboratorEmail,
          role: params.role
        }
      });
    },
    update(params: { appId: string; collabolatorId: string; role: string; status: string }) {
      return axios({
        method: 'put',
        url: `/apps/${params.appId}/collaborations/${params.collabolatorId}`,
        data: {
          role: params.role,
          status: params.status
        }
      });
    },
    remove(params: { appId: string; collabolatorId: string }) {
      return axios({
        method: 'delete',
        url: `/apps/${params.appId}/collaborations/${params.collabolatorId}`
      });
    }
  },
  storage: {
    create(params: { file: Blob | null }) {
      const formData = new FormData();

      formData.append('file', params.file as Blob, `${uuidv4()}.png`);

      return axios({
        method: 'post',
        url: `/storages`,
        data: formData
      });
    }
  }
};
