import React from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import { Auth } from '@utils';
import { App } from './App';
import 'emoji-mart/css/emoji-mart.css';
import './index.scss';

axios.defaults.baseURL = 'https://app.diffapp.link/api/v1';
if (localStorage.getItem('auth')) {
  axios.defaults.headers.common = { Authorization: `Bearer ${Auth.accessToken}` };
}

ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById('root')
);
