/**
 * @param {import('next').NextConfig} nextConfig
 */
const componentPropsPlugin = (nextConfig = {}) => {
  return Object.assign({}, nextConfig, {
    webpack: (config, options) => {
      if (!options.isServer) {
        config.module.rules.unshift({
          test: /src\\components\\.*\.tsx$/,
          use: ['@sitecore-jss\\sitecore-jss-dev-tools\\nextjs-component-props-loader'],
        });
      }

      if (typeof nextConfig.webpack === 'function') {
        return nextConfig.webpack(config, options);
      }

      return config;
    },
  });
};

module.exports = componentPropsPlugin;
