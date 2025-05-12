import axios, { AxiosError } from 'axios';
import { Auth } from '@utils';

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
      axios.interceptors.response.eject(interceptor);

      // Immediately recreate the interceptor for other requests
      createAxiosResponseInterceptor();

      if (!Auth.storage) {
        // If no auth storage, redirect to login
        localStorage.removeItem('auth');
        window.location.href = '/';
        return Promise.reject(error);
      }

      try {
        const response = await axios({
          method: 'post',
          url: '/auth/refresh',
          data: {
            refresh_token: Auth.storage.refreshToken
          }
        });

        if (!response.data.error) {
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
          error.response.config.headers.Authorization = `Bearer ${response.data.data.access_token}`;

          // Make sure axios instance is updated for future requests
          axios.defaults.headers.common.Authorization = `Bearer ${response.data.data.access_token}`;

          // Clone and execute the original request with new token
          return axios(error.response.config);
        }
        throw new Error('Error refreshing token');
      } catch (refreshError: unknown) {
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
      }
    }
  );

  return interceptor;
};
