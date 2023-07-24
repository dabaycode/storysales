const path = require('path');
const { override, addWebpackAlias } = require('customize-cra');

module.exports = override(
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
  })
);
