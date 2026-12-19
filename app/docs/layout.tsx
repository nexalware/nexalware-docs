import { source } from '@/lib/source';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { baseOptions } from '@/lib/layout.shared';
import { shownSections } from '@/lib/sections.mjs';

/** The docs shell: a full-width top bar with a tab per product when more than one is shown, and a sidebar per product. */
export default function Layout({ children }: LayoutProps<'/docs'>) {
  const { nav, ...base } = baseOptions();
  return (
    <DocsLayout
      tree={source.getPageTree()}
      {...base}
      nav={{ ...nav, mode: 'top' }}
      tabMode="navbar"
      {...(shownSections.length === 1 && { tabs: false as const })}
    >
      {children}
    </DocsLayout>
  );
}
