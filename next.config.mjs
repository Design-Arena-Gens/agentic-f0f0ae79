/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    dirs: ["app", "components", "lib", "data"],
  },
  typescript: {
    tsconfigPath: "tsconfig.json",
  },
};

export default nextConfig;
