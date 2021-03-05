import axios from 'axios';

interface IApi {
  token?: string;
  refreshToken?: string;
}

class Api implements IApi {
  client: any;

  token: string;

  refreshToken: string;

  refreshRequest: any;

  constructor(options: any = {}) {
    this.client = options.client || axios.create();
    this.token = options.token;
    this.refreshToken = options.refreshToken;
    this.refreshRequest = null;

    this.client.interceptors.request.use(
      (config: any) => {
        if (!this.token) {
          return config;
        }

        const newConfig = {
          headers: {},
          ...config
        };
        newConfig.headers.Authorization = `Bearer ${this.token}`;
        return newConfig;
      },
      (error: any) => Promise.reject(error)
    );

    this.client.interceptors.response.use(
      (response: any) => response,
      async (error: any) => {
        if (!this.refreshToken || error.response.status !== 401 || error.config.retry) {
          throw error;
        }

        if (!this.refreshRequest) {
          this.refreshRequest = this.client.post('/auth/refresh', {
            refreshToken: this.refreshToken
          });
        }

        const { data } = this.refreshRequest;

        this.token = data.token;
        this.refreshToken = data.refreshToken;

        const newRequest = {
          ...error.config,
          retry: true
        };
        return this.client(newRequest);
      }
    );
  }

  async login({ login, password }: any) {
    const { data } = await this.client.post('/auth/login', { login, password });

    this.token = data.token;
    this.refreshToken = data.refreshToken;
  }

  //   async registraion({ login, password }) {}

  async logout() {
    await this.client.post('/auth/logout');

    this.token = '';
    this.refreshToken = '';
  }

  async getUsers() {
    return this.client('/users').then(({ data }: any) => data);
  }
}

export { Api };
