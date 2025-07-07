import axios, { AxiosError } from 'axios';
import { Auth } from '@utils';

let isRefreshing = false;
let failedQueue: Array<{ resolve: Function; reject: Function }> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });

  failedQueue = [];
};

export const createAxiosResponseInterceptor = () => {
  const interceptor = axios.interceptors.response.use(
    (response) => response,
    async (error) => {
      // Reject promise if usual error
      if ((error && error.response && error.response.status !== 401) || !error || !error.response) {
        return Promise.reject(error);
      }

      /*
       * When response code is 401, try to refresh the token.
       * Eject the interceptor so it doesn't loop in case
       * token refresh causes the 401 response
       */
      const originalRequest = error.config;

      if (!Auth.storage?.refreshToken) {
        // If no refresh token, redirect to login immediately
        localStorage.removeItem('auth');
        window.location.href = '/';
        return Promise.reject(error);
      }

      if (isRefreshing) {
        // If already refreshing, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (token) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return axios(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      // eslint-disable-next-line no-underscore-dangle
      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const response = await axios({
          method: 'post',
          url: '/auth/refresh',
          data: {
            refresh_token: Auth.storage.refreshToken
          }
        });

        if (!response.data.error && response.data.data) {
          const accessData = {
            access_token: response.data.data.access_token,
            expiration_time: response.data.data.expiration_time,
            refresh_token: response.data.data.refresh_token
          };

          const newAuthData = {
            user: {
              id: Auth.storage.user.id,
              full_name: Auth.storage.user.fullName,
              email: Auth.storage.user.email
            },
            ...accessData
          };

          Auth.setStorage(newAuthData);

          // Update the original request config with new token
          const newToken = response.data.data.access_token;

          if (!originalRequest.headers) {
            originalRequest.headers = {};
          }
          originalRequest.headers.Authorization = `Bearer ${newToken}`;

          // Make sure axios instance is updated for future requests
          axios.defaults.headers.common.Authorization = `Bearer ${newToken}`;

          processQueue(null, newToken);

          // Clone and execute the original request with new token
          return axios(originalRequest);
        }
        throw new Error('Error refreshing token - invalid response');
      } catch (refreshError: unknown) {
        processQueue(refreshError, null);

        // Execute logout only for refresh token errors (expired, invalid, etc.)
        const typedError = refreshError as AxiosError<{ error: string }>;
        if (
          typedError.response &&
          (typedError.response.status === 401 ||
            typedError.response.status === 400 ||
            (typedError.response.data &&
              (typedError.response.data.error === 'invalid_token' ||
                typedError.response.data.error === 'expired_token')))
        ) {
          localStorage.removeItem('auth');
          window.location.href = '/';
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }
  );

  return interceptor;
};
