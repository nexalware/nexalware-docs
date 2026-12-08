import Image from 'next/image';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

/** Shared layout options: the nexalware mark and wordmark with a "docs" label, as on nexalware.com, and its links. */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      url: '/docs',
      title: (
        <>
          <Image
            src="/android-chrome-192x192.png"
            alt=""
            width={192}
            height={192}
            className="size-7 shrink-0 rounded-full"
          />
          <span className="text-lg leading-none font-semibold tracking-tight text-[var(--color-nxw-bone)]">
            nexalware
          </span>
          <span className="font-mono text-sm text-[var(--color-nxw-fog)]">docs</span>
        </>
      ),
    },
    themeSwitch: {
      enabled: false,
    },
    githubUrl: 'https://github.com/nexalware',
    links: [
      {
        type: 'main',
        text: 'nexalware.com',
        url: 'https://www.nexalware.com',
        external: true,
      },
    ],
  };
}
