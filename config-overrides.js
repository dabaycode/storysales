
const { paths } = require('react-app-rewired');
const path = require('path');


module.exports = {
    webpack: function (config) {
        config.resolve.alias = { ...config.resolve.alias, ...{
            '@components': path.resolve(__dirname, `${paths.appSrc}/components/`)
        }};
        return config;
    },
  }