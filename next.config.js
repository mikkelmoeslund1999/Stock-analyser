const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "logo.clearbit.com",
      },
    ],
  },
  webpack: (config) => {
    // yahoo-finance2 bundles test/dev files with unresolvable imports
    config.resolve.alias = {
      ...config.resolve.alias,
      "@std/testing/mock": false,
      "@std/testing/bdd": false,
      "@gadicc/fetch-mock-cache/runtimes/deno.ts": false,
      "@gadicc/fetch-mock-cache/stores/fs.ts": false,
    };

    // Ignore the tests/http directory that fetchDevel.js tries to import
    config.resolve.fallback = {
      ...config.resolve.fallback,
    };

    config.plugins.push(
      new (require("webpack")).NormalModuleReplacementPlugin(
        /yahoo-finance2\/dist\/esm\/src\/lib\/fetchDevel\.js/,
        path.resolve(__dirname, "src/lib/yf-noop.js")
      )
    );

    return config;
  },
};

module.exports = nextConfig;
