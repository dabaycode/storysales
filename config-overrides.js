const { override, addWebpackAlias } = require('customize-cra');
const path = require('path');

module.exports = override(
  addWebpackAlias({
    '@components': path.resolve(__dirname, `./src/components`),
    '@custom': path.resolve(__dirname, `./src/custom`),
    '@constants': path.resolve(__dirname, `./src/constants`),
    '@layouts': path.resolve(__dirname, `./src/layouts`),
    '@pages': path.resolve(__dirname, `./src/pages`),
    '@utils': path.resolve(__dirname, `./src/utils`),
    '@/': path.resolve(__dirname, `./src/`)
  })
);
