/** @type {import('next').NextConfig} */
const nextConfig = {
  // The 3D globe and charts are initialized imperatively against the DOM.
  // React Strict Mode double-invokes effects in development, which would
  // create the globe twice. Disabling it keeps the single-init behavior
  // identical in dev and production. (Production never double-invokes.)
  reactStrictMode: false,
};

export default nextConfig;
