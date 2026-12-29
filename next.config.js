const jssConfig = require('./src/temp/config');
const plugins = require('./src/temp/next-config-plugins') || {};

const publicUrl = jssConfig.publicUrl;

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  assetPrefix: publicUrl,

  distDir: process.env.NEXTJS_DIST_DIR || '.next',

  env: {
    PUBLIC_URL: publicUrl,
  },

  i18n: {
    locales: ['en', 'es'],
    defaultLocale: jssConfig.defaultLanguage,
  },

  agentRules: false,

  experimental: {
    agentUpgrade: false,
  },

  reactStrictMode: true,

  poweredByHeader: false,

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'edge*.**',
        port: '',
      },
      {
        protocol: 'https',
        hostname: 'xmc-*.**',
        port: '',
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: '/sitecore/api/:path*',
        destination: `${jssConfig.sitecoreApiHost}/sitecore/api/:path*`,
      },
      {
        source: '/-/:path*',
        destination: `${jssConfig.sitecoreApiHost}/-/:path*`,
      },
      {
        source: '/healthz',
        destination: '/api/healthz',
      },
      {
        source: '/sitecore/service/:path*',
        destination: `${jssConfig.sitecoreApiHost}/sitecore/service/:path*`,
      },
    ];
  },
};

module.exports = () => {
  return Object.values(plugins).reduce((acc, plugin) => plugin(acc), nextConfig);
};
