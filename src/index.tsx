import React from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import { Auth } from '@utils';
import { App } from './App';
import 'emoji-mart/css/emoji-mart.css';
import './index.scss';

axios.defaults.baseURL = 'https://api.diffapp.link/api/v1';

if (Auth.check && Auth.accessToken) {
  axios.defaults.headers.common = { Authorization: `Bearer ${Auth.accessToken}` };
}

//   axios.interceptors.request.use(
//     async (config: any) => {
//       const accessToken = Auth.accessToken;

//       if (Auth.check && accessToken) {
//         config.headers.authorization = `Bearer ${accessToken}`;
//         config.headers['cache-control'] = `no-cache`;

//         if (Auth.storage) {
//           const exp = new Date(Auth.storage.expirationTime).getTime();

//           if (new Date().getTime() < exp) {
//             await Auth.refreshAccessToken();
//             return config;
//           }
//         }
//       }

//       return config;
//     },
//     (error) => Promise.reject(error)
//   );
// }

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
