const { constants } = require('@sitecore-jss/sitecore-jss-nextjs');

const disconnectedServerUrl = `http://localhost:${process.env.PROXY_PORT || 3042}`;
const isDisconnected = process.env.JSS_MODE === constants.JSS_MODE.DISCONNECTED;

/**
 * @param {import('next').NextConfig} nextConfig
 */
const disconnectedPlugin = (nextConfig = {}) => {
  if (!isDisconnected) {
    return nextConfig;
  }

  return Object.assign({}, nextConfig, {
    async rewrites() {
      const existingRewrites = await (nextConfig.rewrites ? nextConfig.rewrites() : []);

      const disconnectedModeRewrites = [
        {
          source: '/sitecore/api/:path*',
          destination: `${disconnectedServerUrl}/sitecore/api/:path*`,
        },
        {
          source: '/data/media/:path*',
          destination: `${disconnectedServerUrl}/data/media/:path*`,
        },
        {
          source: '/assets/:path*',
          destination: `${disconnectedServerUrl}/assets/:path*`,
        },
      ];

      return existingRewrites
        .filter(
          (rewrite) =>
            !disconnectedModeRewrites.find(
              (disconnectedRewrite) => disconnectedRewrite.source === rewrite.source
            )
        )
        .concat(disconnectedModeRewrites);
    },
    webpack: (config, options) => {
      config.resolve.fallback = {
        'sitecore/manifest/sitecore-import.json': false,
        ...config.resolve.fallback,
      };

      if (typeof nextConfig.webpack === 'function') {
        return nextConfig.webpack(config, options);
      }

      return config;
    },
  });
};

module.exports = disconnectedPlugin;
