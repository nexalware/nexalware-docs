import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    const devices =
      'quickstart|concepts|guides|reference|micropython-reference|arduino-reference|device-orchestration|sdk|simulate';
    return [
      { source: '/', destination: '/docs/devices', permanent: false },
      { source: '/docs', destination: '/docs/devices', permanent: false },
      // The Devices pages moved under /docs/devices when AgentOS got its own section; old links keep working.
      { source: `/docs/:page(${devices})`, destination: '/docs/devices/:page', permanent: true },
      { source: `/docs/:page(${devices})/:rest*`, destination: '/docs/devices/:page/:rest*', permanent: true },
    ];
  },
};

export default withMDX(config);
