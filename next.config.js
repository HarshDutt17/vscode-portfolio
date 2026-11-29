/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'avatars.githubusercontent.com' }],
  },
  async redirects() {
    return [
      // Keep old shared resume links working.
      { source: '/Harsh_SDE_java_react_resume.pdf', destination: '/resume.pdf', permanent: true },
    ];
  },
};
