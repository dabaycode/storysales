
// const { paths } = require('react-app-rewired');
// const path = require('path');


// // module.exports = {
// //     webpack: function (config) {
// //         config.resolve.alias = { ...config.resolve.alias, ...{
// //             '@components': path.resolve(__dirname, `${paths.appSrc}/components/`)
// //         }};
// //         return config;
// //     },
// //     paths: function(paths, env) {
// //         // ...add your paths config

// //     path.resolve(paths.appPath, configPath) :

// //         return paths;
// //       },
// //   }

// // module.exports = function override(config, env) {
// //     config.resolve.alias = { ...config.resolve.alias, ...{
// //         '@components': path.resolve(__dirname, `${paths.appSrc}/components/`)
// //     }};
// //     return config;
// //   }

// module.exports = function override(config) {
//   config.resolve = {
//     ...config.resolve,
//     alias: {
//       ...config.resolve.alias,
//       '@components': path.resolve(__dirname, 'src/components'),
//     },
//   };

//   return config;
// };



const { override, addWebpackAlias } = require('customize-cra');
const path = require('path');

module.exports = override(
  addWebpackAlias({
    '@':  path.resolve(__dirname, `./src/`),
    '@components':  path.resolve(__dirname, `./src/components/`),
  })
)