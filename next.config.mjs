/** @type {import('next').NextConfig} */
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');


const nextConfig = {
  
  productionBrowserSourceMaps: true,
  distDir: process.env.DIST_DIR || '.next',
  typescript: {
    ignoreBuildErrors: true,
  },
  // Articles are read from disk at request time, so ship them with the server bundle
  outputFileTracingIncludes: {
    '/**': ['./content/articles/**/*'],
  },

};

export default withNextIntl(nextConfig);
