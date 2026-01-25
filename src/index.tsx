/* eslint-disable import/extensions */
import React from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import * as Sentry from '@sentry/react';
import { Auth, createAxiosResponseInterceptor } from '@utils';
import { ErrorFallback } from '@components';
import { App } from './App';
import './i18n/i18n';
import '@storysdk/core/dist/bundle.css';
import 'react-loading-skeleton/dist/skeleton.css';
import './index.scss';

axios.defaults.baseURL = import.meta.env.VITE_API_URL;
createAxiosResponseInterceptor();

if (import.meta.env.PROD) {
  Sentry.init({
    dsn: 'https://f1f6243c4469af3336043158e8914f52@o4508824947589120.ingest.us.sentry.io/4508824959057920',
    integrations: [Sentry.browserTracingIntegration()],
    tracesSampleRate: 1.0, // 100% всех транзакций (можно снизить в проде)
    replaysSessionSampleRate: 0.1, // 10% записей пользовательских сессий
    replaysOnErrorSampleRate: 1.0, // 100% записей при ошибке
    environment: import.meta.env.MODE, // Устанавливаем среду (dev, prod)
    release: 'storysdk@1.0.0', // Версия проекта
    attachStacktrace: true, // Добавляет стектрейс к ошибкам
    normalizeDepth: 5, // Глубокая нормализация объектов в логах
    sendDefaultPii: true // Отправка данных о пользователях
  });
}

if (Auth.isLoggedIn && Auth.accessToken) {
  axios.defaults.headers.common = {
    Authorization: `Bearer ${Auth.accessToken}`
  };
}

const container = document.getElementById('root');
const root = createRoot(container!);

root.render(
  <React.StrictMode>
    <Sentry.ErrorBoundary
      fallback={({ error, resetError }) => (
        <ErrorFallback error={error as Error} resetErrorBoundary={resetError} />
      )}
    >
      <App />
    </Sentry.ErrorBoundary>
  </React.StrictMode>
);
