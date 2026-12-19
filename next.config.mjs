import { createMDX } from 'fumadocs-mdx/next';
import { shownSections } from './lib/sections.mjs';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  async redirects() {
    const devices =
      'quickstart|concepts|guides|reference|micropython-reference|arduino-reference|device-orchestration|sdk|simulate';
    const home = `/docs/${shownSections[0]}`;
    const hidden = ['devices', 'cloud'].filter((section) => !shownSections.includes(section));
    return [
      { source: '/', destination: home, permanent: false },
      { source: '/docs', destination: home, permanent: false },
      ...hidden.map((section) => ({ source: `/docs/${section}/:rest*`, destination: home, permanent: false })),
      // With Devices hidden, its old addresses go straight to the docs home, temporarily so browsers don't remember it.
      ...(hidden.includes('devices') ? [{ source: `/docs/:page(${devices})/:rest*`, destination: home, permanent: false }] : []),
      // The Devices pages moved under /docs/devices when AgentOS got its own section; old links keep working.
      { source: `/docs/:page(${devices})`, destination: '/docs/devices/:page', permanent: true },
      { source: `/docs/:page(${devices})/:rest*`, destination: '/docs/devices/:page/:rest*', permanent: true },
    ];
  },
};

export default withMDX(config);
