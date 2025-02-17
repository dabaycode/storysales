const path = require('path');
const { override, addWebpackAlias } = require('customize-cra');
const { sentryWebpackPlugin } = require('@sentry/webpack-plugin');

module.exports = override(
  // Добавление алиасов
  addWebpackAlias({
    '@components': path.resolve(__dirname, `./src/components`),
    '@hooks': path.resolve(__dirname, `./src/hooks`),
    '@custom': path.resolve(__dirname, `./src/custom`),
    '@constants': path.resolve(__dirname, `./src/constants`),
    '@layouts': path.resolve(__dirname, `./src/layouts`),
    '@pages': path.resolve(__dirname, `./src/pages`),
    '@utils': path.resolve(__dirname, `./src/utils`),
    '@services': path.resolve(__dirname, `./src/services`),
    '@features': path.resolve(__dirname, `./src/features`),
    '@forms': path.resolve(__dirname, `./src/forms`),
    '@modules': path.resolve(__dirname, `./src/modules`),
    '@store': path.resolve(__dirname, `./src/store`),
    '@hocs': path.resolve(__dirname, `./src/hocs`),
    '@mocks': path.resolve(__dirname, `./src/mocks`),
    '@images': path.resolve(__dirname, `./src/images`)
  }),

  // Включаем sourcemaps для продакшн сборки
  (config) => {
    config.devtool = 'source-map'; // Обеспечиваем генерацию sourcemaps
    // Добавляем плагин Sentry для загрузки sourcemaps
    config.plugins.push(
      sentryWebpackPlugin({
        org: process.env.SENTRY_ORG,
        project: process.env.SENTRY_PROJECT,
        authToken: process.env.SENTRY_AUTH_TOKEN,
        include: './build', // Путь к сборке
        urlPrefix: '~/static/js' // Префикс для вашего JavaScript
      })
    );

    return config;
  }
);
